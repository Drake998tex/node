import { createServer } from "http";
const PORT = 3000;
import { readFile } from "fs";
import path from "path";
import "colors";




const files = {
    "/wąż": "wąż.jpg",
    "/mąż": "mąż.jpg",
    "/książ": "książ.jpg"
};


const __dirname = path.resolve(); // Pobranie ścieżki do bieżącego folderu

const mypath = path.join(__dirname, "static", "index.html");

const server = createServer((req, res) => {
    const url = decodeURI(req.url.toLowerCase());
    const targetFile = files[url];

    if (url === '/favicon.ico') {
        res.writeHead(204);
        return res.end();
    }

    else if(url=="/"){
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<b>Strona głowna:</b>
            <ul>
          <li><a href="/wąż">Zobacz wężą</a></li>
          <li><a href="/mąż">zobacz mężą</a></li>
          <li><a href="/książ">zobacz zamek</a></li>
        </ul>`)
    }

    else if (targetFile) {
        const fullPath = path.join(__dirname, "static", targetFile);
        readFile(fullPath, (error, data) => {
            if (error) {
                console.log(`Błąd: ${targetFile}`.red);
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end("<h1>Błąd 404 - brak zdjęcia!</h1>");
            } else {
                res.writeHead(200, { 'Content-Type': 'image/jpeg' });
                res.end(data); // Wysyłamy surowe dane binarne obrazu
            }
        });
    }
    else{
        res.end("nie znaleziono strony")
    }
    

})


server.listen(3000, () => {
    console.log(" Serwer działa na: ".white + "http://localhost:3000".cyan);
});