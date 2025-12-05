# Hello WASM - Rust WebAssembly Demo

A demonstration project showing how to compile Rust to WebAssembly and run it in two different contexts:
1. A standalone web page
2. A Firefox browser extension

## Overview

This project contains Rust code that is compiled to WebAssembly (WASM) and can be executed in a browser. It demonstrates the basic workflow of:
- Writing Rust code with functions that can be called from JavaScript
- Compiling Rust to WASM using wasm-pack
- Loading and executing WASM in different browser contexts

## Features

The project includes two simple Rust functions:

- **`greet(name: &str)`** - Takes a name and returns a personalized greeting string
- **`show_alert()`** - Calls the browser's `window.alert()` function from Rust code

These functions are exposed to JavaScript using `wasm-bindgen` and can be called from both the web page and the Firefox extension.

## Prerequisites

- **Rust** (1.91.1 or later)
- **Cargo** (comes with Rust)
- **wasm-pack** - Install with: `cargo install wasm-pack`
- **Firefox** (for testing the extension)
- **Python 3** (for running the local HTTP server)

## Project Structure

```
hello-wasm/
├── Cargo.toml              # Rust project configuration
├── Cargo.lock              # Dependency lock file
├── src/
│   └── lib.rs              # Rust source code with WASM functions
├── pkg/                    # Generated WASM binary and JS glue code (after build)
├── index.html              # Standalone web page demo
├── firefox-extension/      # Firefox extension version
│   ├── manifest.json       # Extension configuration
│   ├── popup.html          # Extension popup UI
│   ├── popup.js            # Extension popup logic
│   ├── icon.png            # Extension icon
│   ├── pkg/                # Copy of WASM files for extension
│   └── README.md           # Extension-specific documentation
└── README.md               # This file
```

## Quick Start

### 1. Build the WASM Module

```bash
# Build the Rust code to WebAssembly
wasm-pack build --target web
```

This generates the `pkg/` directory containing:
- `hello_wasm_bg.wasm` - The WebAssembly binary
- `hello_wasm.js` - JavaScript glue code
- TypeScript type definitions

### 2. Option A: Run the Standalone Web Version

```bash
# Start a local HTTP server
python -m http.server 8000

# Open your browser to:
# http://localhost:8000
```

The web page provides:
- A "Show Alert" button that triggers a browser alert from Rust
- An input field and "Greet Me" button that generates a personalized greeting

### 3. Option B: Load the Firefox Extension

1. Open Firefox and navigate to: `about:debugging#/runtime/this-firefox`
2. Click **"Load Temporary Add-on..."**
3. Navigate to the `firefox-extension/` directory
4. Select `manifest.json`
5. Click the green "W" icon in your Firefox toolbar to open the extension popup

See [firefox-extension/README.md](firefox-extension/README.md) for detailed extension instructions.

## How It Works

### Rust Side (src/lib.rs)

```rust
use wasm_bindgen::prelude::*;

// Import JavaScript's alert function
#[wasm_bindgen]
extern "C" {
    fn alert(s: &str);
}

// Export a function to JavaScript
#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello, {}! Welcome to WebAssembly with Rust!", name)
}

#[wasm_bindgen]
pub fn show_alert() {
    alert("Hello from Rust and WebAssembly!");
}
```

The `#[wasm_bindgen]` macro:
- Exports Rust functions to JavaScript
- Imports JavaScript functions into Rust
- Handles type conversions between Rust and JS

### JavaScript Side

```javascript
import init, { greet, show_alert } from './pkg/hello_wasm.js';

// Initialize the WASM module
await init();

// Call Rust functions from JavaScript
show_alert();
const greeting = greet("World");
```

### Build Process

1. **Rust Compilation**: `rustc` compiles Rust code to WASM bytecode
2. **wasm-bindgen**: Generates JavaScript glue code for WASM interop
3. **wasm-opt**: Optimizes the WASM binary (size and performance)
4. **Package**: Creates ready-to-use JavaScript modules

## Development Workflow

### Making Changes to Rust Code

1. Edit `src/lib.rs`
2. Rebuild: `wasm-pack build --target web`
3. For the extension: Copy the updated `pkg/` directory to `firefox-extension/`
4. Reload the web page or extension

### Example: Adding a New Function

```rust
#[wasm_bindgen]
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}
```

Then in JavaScript:
```javascript
import init, { add } from './pkg/hello_wasm.js';
await init();
console.log(add(2, 3)); // 5
```

## Technical Details

### Dependencies

- **wasm-bindgen (0.2)** - Facilitates communication between WASM and JavaScript
  - Handles type conversions (strings, numbers, objects)
  - Provides macros for exporting/importing functions
  - Generates TypeScript type definitions

### Compilation Target

- **crate-type**: `["cdylib", "rlib"]`
  - `cdylib` - Creates a dynamic library (required for WASM)
  - `rlib` - Rust library for potential Rust consumers

### Browser Compatibility

- Modern browsers with WebAssembly support (Chrome, Firefox, Safari, Edge)
- ES6 module support required (for `import` statements)
- The extension specifically targets Firefox (WebExtension Manifest V2)

## Troubleshooting

### WASM Module Won't Load

- **Problem**: CORS errors when loading from `file://`
- **Solution**: Always use an HTTP server (e.g., `python -m http.server`)

### Extension Not Loading

- **Problem**: Manifest errors
- **Solution**: Check Firefox's Browser Console (Ctrl+Shift+J) for errors

### Build Errors

- **Problem**: `wasm32-unknown-unknown` target not found
- **Solution**: Install it with `rustup target add wasm32-unknown-unknown`

### Changes Not Appearing

- **Problem**: Browser caching old WASM
- **Solution**: Hard refresh (Ctrl+Shift+R) or clear browser cache

## Resources

- [Rust and WebAssembly Book](https://rustwasm.github.io/docs/book/)
- [wasm-bindgen Documentation](https://rustwasm.github.io/wasm-bindgen/)
- [wasm-pack Documentation](https://rustwasm.github.io/wasm-pack/)
- [Firefox Extension Workshop](https://extensionworkshop.com/)
- [WebAssembly MDN Docs](https://developer.mozilla.org/en-US/docs/WebAssembly)

## License

This is a demo project for educational purposes.

## Next Steps

Ideas for extending this project:
- Add more complex Rust functions (algorithms, data processing)
- Implement DOM manipulation from Rust
- Add WebAssembly memory management examples
- Create a content script that injects WASM into web pages
- Build a background script that uses WASM for heavy computations
- Add unit tests for Rust code
- Benchmark WASM vs JavaScript performance
