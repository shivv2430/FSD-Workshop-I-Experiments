
const http = require('http');

const server = http.createServer((req, res) => {
    res.statusCode = 200;

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('X-Workshop', 'FSD-Workshop-I');

    res.end('Hello World');
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
