const http = require("http");
const fs = require("fs");
const url = require("url");

const PORT = 3000;

// Function to log requests
function logRequest(req) {
    const parsedUrl = url.parse(req.url, true);
    const route = parsedUrl.pathname;
    const method = req.method;
    const timestamp = new Date().toISOString();

    const logData = `${timestamp} | ${method} | ${route}\n`;

    // Append log (NOT overwrite)
    fs.appendFile("logs.txt", logData, (err) => {
        if (err) {
            console.error("Error writing log:", err);
        }
    });
}

const server = http.createServer((req, res) => {

    logRequest(req); // Log every request

    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    // Routing manually
    if (path === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to Home Page");
    }

    else if (path === "/about" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("About Page");
    }

    else if (path === "/contact" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Contact Page");
    }

    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
