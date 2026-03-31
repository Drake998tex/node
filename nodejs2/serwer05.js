import { createServer } from "http";
import { readFile } from "fs";

const PORT = 3000;

const server = createServer((req, res) => {
    console.log("request");
    console.log(req.method);

    switch (req.method) {
        case "GET":
            readFile("./static/index05.html", "utf8", (err, data) => {
                res.end(data);
            });
            break;

        case "POST":
            let body = "";
            // zbieranie danych w całość
            req.on("data", (chunk) => {
                body += chunk.toString();
            });
            // tu dane już są w całości
            // uwaga: dane z formularza nie przychodzą jako JSON,
            // tylko w formacie: username=Jan&innepole=wartosc
            req.on("end", () => {
                console.log(`Odebrano dane: ${body}`);

                res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
                res.end(`Serwer odebrał dane z formularza: ${body}`);
            });
            break;
    }
});

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`);
});