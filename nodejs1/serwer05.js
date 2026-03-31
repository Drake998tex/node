import { createServer } from "http";
const PORT = 3000;
const server = createServer((req, res) => {
    // console.log(`adres żądania: ${req.url}`)
    let contentType = "text/html; charset=utf-8";
    let content = "";
    const agent = req.headers["user-agent"]
    if (req.url === "/" || req.url === '/tekst') {
        contentType = "text/plain; charset=utf-8";
        content = "<h1>Przeglądarka igenoruje tagi html</h1>";
    }
    else if (req.url === "/strona") {
        content = `
        <h1 style="color:blue;">Witaj!</h1>
        <br>
        <p>To jest renderowane jako <b>HTML!</b></p>`;
    }

    else if (req.url === "/dane") {
        contentType = "application/json;charset=utf-8"
        content = `
        {
  "status": "ok",
  "message": "To jest format json",
  "info": "${agent}",
}
        `
    }

    res.writeHead(200, { "Content-Type": contentType });

    res.end(content);


})

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`)
});