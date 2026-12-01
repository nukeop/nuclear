use std::sync::Mutex;

use serde::Deserialize;
use specta::{datatype::DataType, Types};
use tauri::{
    command, utils::config::WindowConfig, AppHandle, Manager, State, WebviewWindow,
    WebviewWindowBuilder,
};

#[derive(Deserialize)]
#[serde(transparent)]
pub struct WindowOptions(WindowConfig);

impl specta::Type for WindowOptions {
    fn definition(_: &mut Types) -> DataType {
        DataType::Reference(specta_typescript::define("WindowOptions"))
    }
}

#[derive(Default)]
pub struct WaitingWindow(Mutex<Option<WindowConfig>>);

#[command]
#[specta::specta]
pub fn windows_prepare(
    waiting: State<'_, WaitingWindow>,
    label: String,
    options: WindowOptions,
) -> Result<(), String> {
    let WindowOptions(mut config) = options;
    config.label = label;
    *waiting.0.lock().map_err(|err| err.to_string())? = Some(config);
    Ok(())
}

#[command]
#[specta::specta]
pub fn windows_close(app: AppHandle, label: String) -> Result<(), String> {
    if label == "main" {
        return Err("Not allowed to close the main window via the Windows API".into());
    }
    let Some(window) = app.get_webview_window(&label) else {
        return Ok(());
    };
    window.close().map_err(|err| err.to_string())
}

pub fn build_main_window(app: &AppHandle) -> tauri::Result<WebviewWindow> {
    let config = app
        .config()
        .app
        .windows
        .iter()
        .find(|window| window.label == "main")
        .cloned()
        .unwrap_or_default();

    let builder = WebviewWindowBuilder::from_config(app, &config)?;
    #[cfg(desktop)]
    let builder = child_windows::with_handlers(app, builder);
    let main = builder.build()?;
    #[cfg(desktop)]
    child_windows::close_when_destroyed(&main);
    Ok(main)
}

#[cfg(desktop)]
mod child_windows {
    use tauri::{
        utils::config::WindowConfig,
        webview::{NewWindowFeatures, NewWindowResponse, PageLoadEvent},
        AppHandle, Manager, Url, WebviewUrl, WebviewWindow, WebviewWindowBuilder, WindowEvent, Wry,
    };

    use super::WaitingWindow;

    pub fn with_handlers<'a>(
        app: &AppHandle,
        builder: WebviewWindowBuilder<'a, Wry, AppHandle>,
    ) -> WebviewWindowBuilder<'a, Wry, AppHandle> {
        let handle = app.clone();
        builder
            .on_new_window(move |url, features| open_waiting_window(&handle, &url, features))
            .on_page_load(|main, payload| {
                if payload.event() == PageLoadEvent::Started {
                    close_child_windows(main.app_handle());
                }
            })
    }

    pub fn close_when_destroyed(main: &WebviewWindow) {
        let app = main.app_handle().clone();
        main.on_window_event(move |event| {
            if let WindowEvent::Destroyed = event {
                close_child_windows(&app);
            }
        });
    }

    fn close_child_windows(app: &AppHandle) {
        for (label, window) in app.webview_windows() {
            if label == "main" {
                continue;
            }
            if let Err(err) = window.close() {
                log::error!("Failed to close window {label}: {err}");
            }
        }
    }

    fn open_waiting_window(
        app: &AppHandle,
        url: &Url,
        features: NewWindowFeatures,
    ) -> NewWindowResponse<Wry> {
        if url.path() != "/portal-window.html" {
            log::warn!("Refusing to open a window for: {url}. New windows must use the portal window template.");
            return NewWindowResponse::Deny;
        }

        let Some(config) = take_waiting(app) else {
            log::warn!(
                "Refusing to open a window for: {url}. New windows must use Nuclear's Window API."
            );
            return NewWindowResponse::Deny;
        };

        match build_waiting_window(app, config, features) {
            Ok(window) => NewWindowResponse::Create { window },
            Err(err) => {
                log::error!("Failed to open a window: {err}");
                NewWindowResponse::Deny
            }
        }
    }

    fn take_waiting(app: &AppHandle) -> Option<WindowConfig> {
        let waiting = app.state::<WaitingWindow>();
        let mut waiting = waiting.0.lock().ok()?;
        waiting.take()
    }

    fn build_waiting_window(
        app: &AppHandle,
        mut config: WindowConfig,
        features: NewWindowFeatures,
    ) -> tauri::Result<WebviewWindow> {
        config.url =
            WebviewUrl::External("about:blank".parse().expect("about:blank is a valid url"));

        WebviewWindowBuilder::from_config(app, &config)?
            .window_features(features)
            .build()
    }
}
