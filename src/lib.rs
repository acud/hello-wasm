use wasm_bindgen::prelude::*;

// Import the window.alert function from JavaScript
#[wasm_bindgen]
extern "C" {
    fn alert(s: &str);
}

// Export a greet function that can be called from JavaScript
#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello, {}! Welcome to WebAssembly with Rust!", name)
}

// Export a function that shows an alert in the browser
#[wasm_bindgen]
pub fn show_alert() {
    alert("Hello from Rust and WebAssembly!");
}
