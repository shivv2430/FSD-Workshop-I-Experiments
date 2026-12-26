import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// Get the project directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to serve HTML files
async function serveHTML(fileName, res) {
    try {
        const filePath = path.join(__dirname, 'public', fileName);
        const content = await fs.readFile(filePath, 'utf8');

        res.setHeader('Content-Type', 'text/html');
        res.send(content);
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
}

// Home route
app.get('/', (req, res) => {
    serveHTML('index.html', res);
});

// About route
app.get('/about', (req, res) => {
    serveHTML('about.html', res);
});

// Contact route
app.get('/contact', (req, res) => {
    serveHTML('contact.html', res);
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).send('Page not found');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});