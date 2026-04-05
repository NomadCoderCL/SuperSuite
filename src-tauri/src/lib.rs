use std::sync::Mutex;

struct AppState {
    // We will hold the Llama Context here once llama_cpp_2 is fully implemented.
    pub ai_ready: Mutex<bool>,
}

#[tauri::command]
fn init_ai(state: tauri::State<AppState>) -> Result<String, String> {
    let mut ready = state.ai_ready.lock().unwrap();
    *ready = true;
    Ok("Edge AI Initialized locally".to_string())
}

#[tauri::command]
async fn generate_text(prompt: String, state: tauri::State<'_, AppState>) -> Result<String, String> {
    let ready = state.ai_ready.lock().unwrap();
    if !*ready {
        return Err("AI is not initialized yet.".into());
    }
    
    // Placeholder for actual llama_cpp_2 inference logic
    let simulated_response = format!("Respuesta generada por SuperSuite AI para: {}", prompt);
    
    Ok(simulated_response)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(AppState {
            ai_ready: Mutex::new(false),
        })
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![init_ai, generate_text])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
