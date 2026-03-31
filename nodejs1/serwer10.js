import { createServer } from "http";
import { readFile } from "fs";
import path from "path";
import "colors";

const PORT = 3000;
const __dirname = path.resolve();

const files = {
    "/style.css": "style.css",
    "/script.js": "script.js",
};

const server = createServer((req, res) => {
    const url = decodeURI(req.url.toLowerCase());
    const targetFile = files[url];

    if (url === '/favicon.ico') {
        res.writeHead(204);
        return res.end();
    } else if (url === "/") {
        const mypath = path.join(__dirname, "static", "third.html");
        readFile(mypath, (error, data) => {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data);
        });
    } else if (targetFile) {
        const fullPath = path.join(__dirname, "static", targetFile);
        readFile(fullPath, (error, data) => {
            if (error) {
                console.log(`Błąd: ${targetFile}`.red);
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end("<h1>Błąd 404 - brak zdjęcia!</h1>");
            } else if (url == "/style.css") {
                res.writeHead(200, { 'Content-Type': 'text/css' });
                res.end(data);
            } else if (url == "/script.js") {
                res.writeHead(200, { 'Content-Type': 'text/javascript' });
                res.end(data);
            }
        });
    } else {
        res.end("nie znaleziono strony");
    }
});

server.listen(PORT, () => {
    console.log(" Serwer działa na: ".white + "http://localhost:3000".cyan);
});