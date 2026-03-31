import { createServer } from "http";
import { readFile } from "fs";

const PORT = 3000;

const server = createServer((req, res) => {
    console.log("request");
    console.log(req.method);

    switch (req.method) {
        case "GET":
            readFile("./static/index04.html", "utf8", (err, data) => {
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
                console.log("Serwer odebrał (POST):", body);
                // wszystko co odesłane w res.end() trafia z powrotem do fetch
                res.end(`Serwer otrzymał: ${body}`);
            });
            break;
    }
});

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`);
});