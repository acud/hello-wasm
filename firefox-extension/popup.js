// Import the WASM module
import init, { greet, show_alert } from './pkg/hello_wasm.js';

// Initialize WASM and set up event listeners
async function initialize() {
    try {
        // Initialize the WASM module
        await init();

        console.log('WASM module loaded successfully in Firefox extension!');

        // Update status
        document.getElementById('status').textContent = 'WASM module loaded successfully!';
        document.getElementById('status').style.color = '#4CAF50';

        // Set up event listeners
        document.getElementById('alertBtn').addEventListener('click', () => {
            show_alert();
        });

        document.getElementById('greetBtn').addEventListener('click', () => {
            const name = document.getElementById('nameInput').value || 'World';
            const greeting = greet(name);
            const output = document.getElementById('output');
            output.textContent = greeting;
            output.style.display = 'block';
        });

    } catch (error) {
        console.error('Failed to initialize WASM:', error);
        document.getElementById('status').textContent = 'Error loading WASM: ' + error.message;
        document.getElementById('status').style.color = '#f44336';
    }
}

// Initialize when the popup loads
initialize();
