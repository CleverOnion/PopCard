// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;
use tauri_plugin_global_shortcut::GlobalShortcutExt;

#[tauri::command]
fn create_new_card(app: tauri::AppHandle, card_id: u32) -> Result<(), String> {
    use tauri::{WebviewUrl, WebviewWindowBuilder};
    
    let window_label = format!("card-{}", card_id);
    
    // 每个窗口稍微偏移
    let offset = (card_id - 1) * 30;
    let x = 760.0 + offset as f64;
    let y = 340.0 + offset as f64;
    
    WebviewWindowBuilder::new(
        &app,
        &window_label,
        WebviewUrl::App("index.html".into())
    )
    .title(format!("PopCard #{}", card_id))
    .inner_size(500.0, 380.0)
    .position(x, y)
    .decorations(false)
    .transparent(true)
    .always_on_top(true)
    .resizable(true)
    .build()
    .map_err(|e| e.to_string())?;
    
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .setup(|app| {
            use tauri_plugin_global_shortcut::{Shortcut, ShortcutState};
            
            let app_handle = app.handle().clone();
            
            // Ctrl+Shift+Space - 显示/隐藏主窗口
            let main_shortcut: Shortcut = "CmdOrCtrl+Shift+Space".parse().unwrap();
            let app1 = app_handle.clone();
            app.global_shortcut().on_shortcut(main_shortcut, move |_app, _shortcut, event| {
                if event.state == ShortcutState::Pressed {
                    if let Some(window) = app1.get_webview_window("main") {
                        if window.is_visible().unwrap_or(false) {
                            let _ = window.hide();
                        } else {
                            let _ = window.show();
                            let _ = window.set_focus();
                        }
                    }
                }
            })?;
            
            // Ctrl+Shift+N - 创建新卡片（添加防抖）
            let new_card_shortcut: Shortcut = "CmdOrCtrl+Shift+N".parse().unwrap();
            let app2 = app_handle.clone();
            app.global_shortcut().on_shortcut(new_card_shortcut, move |_app, _shortcut, event| {
                use std::sync::atomic::{AtomicU32, AtomicBool, Ordering};
                use std::time::{SystemTime, UNIX_EPOCH};
                
                static CARD_COUNTER: AtomicU32 = AtomicU32::new(2);
                static CREATING: AtomicBool = AtomicBool::new(false);
                static mut LAST_CREATE_TIME: u64 = 0;
                
                if event.state == ShortcutState::Pressed {
                    // 防止连续创建（500ms 内只能创建一个）
                    let now = SystemTime::now().duration_since(UNIX_EPOCH).unwrap().as_millis() as u64;
                    unsafe {
                        if now - LAST_CREATE_TIME < 500 {
                            println!("创建太频繁，忽略");
                            return;
                        }
                        LAST_CREATE_TIME = now;
                    }
                    
                    // 防止并发创建
                    if CREATING.compare_exchange(false, true, Ordering::SeqCst, Ordering::SeqCst).is_ok() {
                        let counter = CARD_COUNTER.fetch_add(1, Ordering::SeqCst);
                        let app_clone = app2.clone();
                        
                        std::thread::spawn(move || {
                            let result = create_new_card(app_clone, counter);
                            if let Err(e) = result {
                                eprintln!("创建窗口失败: {}", e);
                            }
                            CREATING.store(false, Ordering::SeqCst);
                        });
                    }
                }
            })?;
            
            // F1 - 显示/隐藏帮助窗口
            let f1_shortcut: Shortcut = "F1".parse().unwrap();
            let app3 = app_handle.clone();
            app.global_shortcut().on_shortcut(f1_shortcut, move |_app, _shortcut, event| {
                use tauri::{WebviewUrl, WebviewWindowBuilder};
                
                if event.state == ShortcutState::Pressed {
                    if let Some(help_window) = app3.get_webview_window("help") {
                        if help_window.is_visible().unwrap_or(false) {
                            let _ = help_window.hide();
                        } else {
                            let _ = help_window.show();
                            let _ = help_window.set_focus();
                        }
                    } else {
                        let _ = WebviewWindowBuilder::new(
                            &app3,
                            "help",
                            WebviewUrl::App("help.html".into())
                        )
                        .title("PopCard - 帮助")
                        .inner_size(600.0, 500.0)
                        .center()
                        .decorations(false)
                        .transparent(true)
                        .always_on_top(true)
                        .resizable(false)
                        .build();
                    }
                }
            })?;
            
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![create_new_card])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
