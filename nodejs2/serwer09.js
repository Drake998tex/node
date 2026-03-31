import { createServer } from "http";
import { readFile } from "fs";

const PORT = 3000;

const server = createServer((req, res) => {
    console.log("request");
    console.log(req.method);

    switch (req.method) {
        case "GET":
            readFile("./static/index09.html", "utf8", (err, data) => {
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

                const koszyk = JSON.parse(body);

                // uodpornienie: sprawdzamy czy to tablica i czy nie jest pusta
                if (!Array.isArray(koszyk) || koszyk.length === 0) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: "Koszyk jest pusty lub dane są nieprawidłowe" }));
                    return;
                }

                const razem = koszyk.reduce((a, b) => a + b.price, 0);
                const ilosc = koszyk.length;
                const srednia = (razem / ilosc).toFixed(2);
                const najdrozszy = koszyk.reduce((a, b) => a.price > b.price ? a : b);

                const raport = { razem, ilosc, srednia: Number(srednia), najdrozszy };
                console.log("Raport:", raport);

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(raport));
            });
            break;
    }
});

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`);
});