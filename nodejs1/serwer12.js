import { createServer } from "http";
import { readFile } from "fs";
import path from "path";
import "colors";

const __dirname = path.resolve();

const server = createServer((req, res) => {
    const url = req.url;

    // a) wyrażenie regularne
    const photoMatch = url.match(/^\/photo\/(\d+)$/);

    if (photoMatch) {
        const photoId = photoMatch[1];

        // b) budowanie stringa z odpowiedzią
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.write(`<h1>Zdjęcie nr ${photoId}</h1>`);
        res.write(`<img src='/gfx/${photoId}.jpg'>`);
        res.write("<a href='/'>Powrót</a>");
        res.end();

    // c) dynamiczne serwowanie plików
    } else if (url.startsWith("/gfx/")) {
        const fileName = path.basename(url);
        const filePath = path.join(__dirname, "static", "gfx", fileName);
        readFile(filePath, (err, data) => {
            if (!err) {
                res.writeHead(200, { "Content-Type": "image/jpeg" });
                res.end(data);
            } else {
                res.writeHead(404);
                res.end("<h1>Brak pliku</h1>");
            }
        });

    } else if (url === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`
            <html><body>
                <h1>Photo Viewer</h1>
                <a href="/photo/1">Zdjęcie 1</a><br>
                <a href="/photo/2">Zdjęcie 2</a><br>
                <a href="/photo/3">Zdjęcie 3</a>
            </body></html>
        `);
    } else {
        res.writeHead(404);
        res.end("<h1>404 - nie znaleziono</h1>");
    }
});

server.listen(3000, () => {
    console.log(" Serwer działa na: ".white + "http://localhost:3000".cyan);
});