const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Parse URL
    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);

    // Prevent directory traversal
    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
    }

    // Get file extension
    const ext = path.extname(filePath);

    // Determine content type
    const contentType = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json',
        '.jpg': 'image/jpeg',
        '.png': 'image/png',
        '.gif': 'image/gif',
        '.mp3': 'audio/mp3'
    }[ext] || 'application/octet-stream';

    // Prepare headers based on file type
    const headers = { 'Content-Type': contentType };

    // Add cache headers
    if (ext === '.html') {
        headers['Cache-Control'] = 'no-cache, no-store, must-revalidate, max-age=0, private';
        headers['Pragma'] = 'no-cache';
        headers['Expires'] = '-1';
    } else if (ext === '.js' || ext === '.css') {
        headers['Cache-Control'] = 'public, max-age=3600';
    } else {
        headers['Cache-Control'] = 'public, max-age=86400';
    }

    // Read file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
            return;
        }

        res.writeHead(200, headers);
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log('Press Ctrl+C to stop');
});