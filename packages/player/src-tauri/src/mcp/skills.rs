use std::borrow::Cow;
use std::collections::BTreeMap;

use base64::prelude::{Engine, BASE64_STANDARD};
use percent_encoding::{utf8_percent_encode, AsciiSet, NON_ALPHANUMERIC};
use rmcp::model::{
    CacheScope, GetSkillResult, ListSkillsResult, ReadResourceResult, ResourceContents, Skill,
    SkillFrontmatter, SkillResource, SkillResources,
};
use rmcp::ErrorData;
use rust_embed::RustEmbed;

const CACHE_TTL_MS: u64 = 60 * 60 * 1000;
const URI_PATH_ESCAPES: &AsciiSet = &NON_ALPHANUMERIC
    .remove(b'-')
    .remove(b'.')
    .remove(b'_')
    .remove(b'~')
    .remove(b'/');

#[derive(RustEmbed)]
#[folder = "skills/"]
struct SkillFiles;

type FileBytes = Cow<'static, [u8]>;

pub struct EmbeddedSkills {
    skills: Vec<Skill>,
    files_by_uri: BTreeMap<String, FileBytes>,
}

impl EmbeddedSkills {
    pub fn load() -> Self {
        let files_by_path: BTreeMap<String, FileBytes> = SkillFiles::iter()
            .filter(|path| !is_hidden(path))
            .filter_map(|path| SkillFiles::get(&path).map(|file| (path.into_owned(), file.data)))
            .collect();

        let skills: Vec<Skill> = files_by_path
            .keys()
            .filter_map(|path| path.strip_suffix("/SKILL.md"))
            .filter(|folder| !folder.contains('/'))
            .filter_map(|folder| match build_skill(folder, &files_by_path) {
                Ok(skill) => Some(skill),
                Err(message) => {
                    log::warn!("Skipping MCP skill {folder}: {message}");
                    None
                }
            })
            .collect();

        let files_by_uri = files_by_path
            .into_iter()
            .filter(|(path, _)| {
                skills
                    .iter()
                    .any(|skill| path.starts_with(&format!("{}/", skill.name())))
            })
            .map(|(path, bytes)| (uri_of(&path), bytes))
            .collect();

        Self {
            skills,
            files_by_uri,
        }
    }

    pub fn list_skills(&self) -> ListSkillsResult {
        let mut result = ListSkillsResult::with_all_items(self.skills.clone());
        result.ttl_ms = Some(CACHE_TTL_MS);
        result.cache_scope = Some(CacheScope::Public);
        result
    }

    pub fn get_skill(&self, uri: &str) -> Result<GetSkillResult, ErrorData> {
        let skill = self
            .skills
            .iter()
            .find(|skill| skill.uri == uri)
            .ok_or_else(|| ErrorData::invalid_params(format!("Unknown skill {uri}"), None))?;
        Ok(GetSkillResult::new(skill.clone())
            .with_ttl_ms(CACHE_TTL_MS)
            .with_cache_scope(CacheScope::Public))
    }

    pub fn read_resource(&self, uri: &str) -> Result<ReadResourceResult, ErrorData> {
        let bytes = self
            .files_by_uri
            .get(uri)
            .ok_or_else(|| ErrorData::invalid_params(format!("Unknown skill file {uri}"), None))?;
        let contents = match std::str::from_utf8(bytes) {
            Ok(text) => ResourceContents::text(text, uri),
            Err(_) => ResourceContents::blob(BASE64_STANDARD.encode(bytes), uri),
        };
        let contents = match mime_guess::from_path(uri).first() {
            Some(mime_type) => contents.with_mime_type(mime_type.essence_str()),
            None => contents,
        };
        Ok(ReadResourceResult::new(vec![contents]))
    }
}

fn build_skill(folder: &str, files_by_path: &BTreeMap<String, FileBytes>) -> Result<Skill, String> {
    let skill_md_path = format!("{folder}/SKILL.md");
    let frontmatter = parse_frontmatter(&files_by_path[&skill_md_path])?;
    let folder_prefix = format!("{folder}/");
    let resources = files_by_path
        .iter()
        .filter(|(path, _)| path.starts_with(&folder_prefix))
        .map(|(path, bytes)| SkillResource::from_bytes(uri_of(path), bytes))
        .collect();
    let skill = Skill::new(
        uri_of(&skill_md_path),
        frontmatter,
        SkillResources::Files(resources),
    );
    skill.validate().map_err(|error| error.to_string())?;
    Ok(skill)
}

fn parse_frontmatter(skill_md: &[u8]) -> Result<SkillFrontmatter, String> {
    let text = std::str::from_utf8(skill_md).map_err(|_| "SKILL.md is not UTF-8".to_string())?;
    let mut lines = text.split_inclusive('\n');
    if lines.next().map(str::trim_end) != Some("---") {
        return Err("SKILL.md does not start with a --- frontmatter block".into());
    }
    let start = text.find('\n').map_or(text.len(), |index| index + 1);
    let mut end = start;
    for line in lines {
        if line.trim_end() == "---" {
            return yaml_serde::from_str(&text[start..end])
                .map_err(|error| format!("Invalid SKILL.md frontmatter: {error}"));
        }
        end += line.len();
    }
    Err("SKILL.md frontmatter has no closing ---".into())
}

fn is_hidden(path: &str) -> bool {
    path.split('/').any(|segment| segment.starts_with('.'))
}

fn uri_of(path: &str) -> String {
    format!("skill://{}", utf8_percent_encode(path, URI_PATH_ESCAPES))
}

#[cfg(test)]
mod tests {
    use std::collections::BTreeSet;
    use std::fs;
    use std::path::{Path, PathBuf};

    use rmcp::model::ErrorCode;

    use super::*;
    use crate::mcp::metadata;

    fn skills_dir() -> PathBuf {
        Path::new(env!("CARGO_MANIFEST_DIR")).join("skills")
    }

    fn files_under(dir: &Path) -> Vec<String> {
        let mut files = Vec::new();
        for entry in fs::read_dir(dir).unwrap() {
            let path = entry.unwrap().path();
            let relative_path = path
                .strip_prefix(skills_dir())
                .unwrap()
                .to_str()
                .unwrap()
                .replace('\\', "/");
            if is_hidden(&relative_path) {
                continue;
            }
            if path.is_dir() {
                files.extend(files_under(&path));
            } else {
                files.push(relative_path);
            }
        }
        files.sort();
        files
    }

    fn skill_names() -> Vec<String> {
        let mut names: Vec<String> = fs::read_dir(skills_dir())
            .unwrap()
            .map(|entry| entry.unwrap().path())
            .filter(|path| path.join("SKILL.md").is_file())
            .map(|path| path.file_name().unwrap().to_str().unwrap().to_string())
            .filter(|name| !is_hidden(name))
            .collect();
        names.sort();
        names
    }

    fn get(skills: &EmbeddedSkills, name: &str) -> Skill {
        skills
            .get_skill(&format!("skill://{name}/SKILL.md"))
            .unwrap()
            .skill
    }

    fn manifest_of(skill: Skill) -> Vec<SkillResource> {
        let SkillResources::Files(files) = skill.resources else {
            panic!("{} has no file manifest", skill.uri);
        };
        files
    }

    fn frontmatter_on_disk(name: &str) -> serde_json::Value {
        let skill_md = fs::read_to_string(skills_dir().join(name).join("SKILL.md")).unwrap();
        let yaml: Vec<&str> = skill_md
            .lines()
            .skip(1)
            .take_while(|line| line.trim_end() != "---")
            .collect();
        yaml_serde::from_str(&yaml.join("\n")).unwrap()
    }

    fn read_text(skills: &EmbeddedSkills, uri: &str) -> String {
        let result = skills.read_resource(uri).unwrap();
        match &result.contents[0] {
            ResourceContents::TextResourceContents { text, .. } => text.clone(),
            other => panic!("{uri} is not served as text: {other:?}"),
        }
    }

    fn domain_method_references(text: &str) -> Vec<(String, String)> {
        let mut references = Vec::new();
        let identifier_runs = text.split(|character: char| {
            !(character.is_ascii_alphanumeric() || character == '_' || character == '.')
        });
        for run in identifier_runs {
            let parts: Vec<&str> = run.split('.').collect();
            for pair in parts.windows(2) {
                let (domain, method) = (pair[0], pair[1]);
                if !method.is_empty() && metadata::list_methods(domain).is_ok() {
                    references.push((domain.to_string(), method.to_string()));
                }
            }
        }
        references
    }

    #[test]
    fn lists_one_skill_per_folder_with_a_skill_md() {
        let skills = EmbeddedSkills::load();

        let listed: Vec<String> = skills
            .list_skills()
            .skills
            .into_iter()
            .map(|skill| skill.uri)
            .collect();

        let mut expected: Vec<String> = skill_names()
            .iter()
            .map(|name| format!("skill://{name}/SKILL.md"))
            .collect();
        expected.sort();
        assert_eq!(listed, expected);
    }

    #[test]
    fn skill_frontmatter_has_every_field_of_the_skill_md() {
        let skills = EmbeddedSkills::load();

        for name in skill_names() {
            let served = serde_json::to_value(get(&skills, &name).frontmatter).unwrap();

            assert_eq!(served, frontmatter_on_disk(&name), "{name}");
        }
    }

    #[test]
    fn list_and_get_results_carry_a_public_cache_hint() {
        let skills = EmbeddedSkills::load();
        let list = skills.list_skills();
        let get = skills
            .get_skill(&format!("skill://{}/SKILL.md", skill_names()[0]))
            .unwrap();

        assert_eq!(
            (list.ttl_ms.is_some(), list.cache_scope),
            (true, Some(CacheScope::Public))
        );
        assert_eq!(
            (get.ttl_ms.is_some(), get.cache_scope),
            (true, Some(CacheScope::Public))
        );
    }

    #[test]
    fn skill_manifest_lists_every_file_in_its_folder() {
        let skills = EmbeddedSkills::load();

        for name in skill_names() {
            let manifest: Vec<String> = manifest_of(get(&skills, &name))
                .into_iter()
                .map(|file| file.uri)
                .collect();

            let expected: Vec<String> = files_under(&skills_dir().join(&name))
                .iter()
                .map(|path| format!("skill://{path}"))
                .collect();
            assert_eq!(manifest, expected);
        }
    }

    #[test]
    fn serves_every_skill_file_with_the_contents_and_digest_of_its_manifest() {
        let skills = EmbeddedSkills::load();
        let manifest: BTreeMap<String, SkillResource> = skills
            .list_skills()
            .skills
            .into_iter()
            .flat_map(manifest_of)
            .map(|file| (file.uri.clone(), file))
            .collect();

        for path in files_under(&skills_dir()) {
            let uri = format!("skill://{path}");
            let served = read_text(&skills, &uri);

            let on_disk = fs::read_to_string(skills_dir().join(&path)).unwrap();
            assert_eq!(served, on_disk, "{path}");
            manifest[&uri].verify(served.as_bytes()).unwrap();
        }
    }

    #[test]
    fn parses_frontmatter_whose_delimiters_have_trailing_whitespace() {
        let skill_md =
            "--- \r\nname: example\r\ndescription: An example\r\n---\t\r\n\r\n# Example\r\n";

        let frontmatter = parse_frontmatter(skill_md.as_bytes()).unwrap();

        assert_eq!(frontmatter, SkillFrontmatter::new("example", "An example"));
    }

    #[test]
    fn rejects_an_unknown_skill_as_invalid_params() {
        let skills = EmbeddedSkills::load();

        let error = skills
            .get_skill("skill://no-such-skill/SKILL.md")
            .unwrap_err();

        assert_eq!(error.code, ErrorCode::INVALID_PARAMS);
    }

    #[test]
    fn rejects_an_unknown_file_as_invalid_params() {
        let skills = EmbeddedSkills::load();

        let error = skills
            .read_resource("skill://no-such-skill/notes.md")
            .unwrap_err();

        assert_eq!(error.code, ErrorCode::INVALID_PARAMS);
    }

    #[test]
    fn every_domain_method_in_the_skills_is_known_to_metadata() {
        let mut unknown = BTreeSet::new();
        for path in files_under(&skills_dir()) {
            if !path.ends_with(".md") {
                continue;
            }
            let text = fs::read_to_string(skills_dir().join(&path)).unwrap();
            for (domain, method) in domain_method_references(&text) {
                if metadata::method_details(&domain, &method).is_err() {
                    unknown.insert(format!("{path}: {domain}.{method}"));
                }
            }
        }

        assert_eq!(unknown, BTreeSet::<String>::new());
    }
}
