import { createServer } from "http";
import { readFile } from "fs";

const PORT = 3000;

const server = createServer((req, res) => {
    console.log("request");
    console.log(req.method);

    switch (req.method) {
        case "GET":
            readFile("./static/index06.html", "utf8", (err, data) => {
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
            req.on("end", () => {
                console.log(`Odebrano dane: ${body}`);

                const liczby = JSON.parse(body);

                // uodpornienie na błędne dane
                if (!Array.isArray(liczby)) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: "Oczekiwano tablicy liczb" }));
                    return;
                }

                const suma = liczby.reduce((a, b) => a + b, 0);
                console.log(`Suma: ${suma}`);

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ wynik: suma }));
            });
            break;
    }
});

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`);
});