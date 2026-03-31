import { createServer } from "http";
import { readFile } from "fs";
import path from "path";
import "colors";
import { parse } from "url";

const PORT = 3000;
const __dirname = path.resolve();

const server = createServer((req, res) => {
    const urlParts = parse(req.url, true);
    const query = urlParts.query;
    const ilosc = parseInt(query.a) || 0;

    if (req.url === "/front.jpg") {
        readFile(path.join(__dirname, "static", "front.jpg"), (error, data) => {
            res.writeHead(200, { 'Content-Type': 'image/jpeg' });
            res.end(data);
        });
    } else if (urlParts.pathname === "/") {
        if (ilosc === 0) {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`
                <html><body>
                    <h1>Cwiczenie 11 - wpisz np. <a href="/?a=10">/?a=10</a> w adresie URL</h1>
                </body></html>
            `);
        } else {
            let imgs = "";
            for (let i = 0; i < ilosc; i++) {
                imgs += `<img src="/front.jpg" style="width:250px; margin:5px; border-radius:8px;">`;
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`
                <html>
                <body style="background:#111; color:#fff; text-align:center; font-family:sans-serif;">
                    <h2>Wygenerowano ${ilosc} obrazków</h2>
                    <div style="display:flex; flex-wrap:wrap; justify-content:center;">
                        ${imgs}
                    </div>
                    <br><a href="/" style="color:violet;">Powrót</a>
                </body></html>
            `);
        }
    } else {
        res.writeHead(404);
        res.end("nie znaleziono strony");
    }
});

server.listen(PORT, () => {
    console.log(" Serwer działa na: ".white + "http://localhost:3000".cyan);
});