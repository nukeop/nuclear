use serde::Deserialize;
use specta::{datatype::DataType, Types};
use tauri::{
    command, utils::config::WindowConfig, AppHandle, WebviewUrl, WebviewWindowBuilder,
};

#[derive(Deserialize)]
#[serde(transparent)]
pub struct WindowOptions(WindowConfig);

impl specta::Type for WindowOptions {
    fn definition(_: &mut Types) -> DataType {
        DataType::Reference(specta_typescript::define("WindowOptions"))
    }
}

#[command]
#[specta::specta]
pub async fn windows_open(
    app: AppHandle,
    label: String,
    options: WindowOptions,
) -> Result<(), String> {
    let WindowOptions(mut config) = options;
    config.label = label;
    config.url = WebviewUrl::App("window.html".into());

    WebviewWindowBuilder::from_config(&app, &config)
        .and_then(|builder| builder.build())
        .map_err(|err| err.to_string())?;
    Ok(())
}
