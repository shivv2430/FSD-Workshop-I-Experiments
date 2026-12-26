const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, 'notes.txt');

async function runCrud() {
    try {
        // Create the file and write initial text
        await fs.writeFile(filePath, 'FSD Workshop-I', 'utf8');
        console.log('File created.');

        // Read and display the original content
        const originalContent = await fs.readFile(filePath, 'utf8');
        console.log('Original content:');
        console.log(originalContent);

        // Append new text to the existing file
        await fs.appendFile(filePath, '\nLearning Node.js file system module.', 'utf8');

        // Read and display the updated content
        const updatedContent = await fs.readFile(filePath, 'utf8');
        console.log('Updated content:');
        console.log(updatedContent);

        // Delete the file
        await fs.unlink(filePath);
        console.log('File deleted.');
    } catch (error) {
        console.error('File operation failed:', error.message);
    }
}

runCrud();
