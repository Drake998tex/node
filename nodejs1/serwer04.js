import { createServer } from "http";
const PORT = 3000;
const server = createServer((req, res) => {
    // console.log(`adres żądania: ${req.url}`)
    const agent = req.headers["user-agent"]
    let name = "test";
    let color ="black";
    if (agent.includes("Edg")) {
        name = "Microsoft Edge";
        color = "#0078d7";
        
    }
    else if (agent.includes("Firefox")) {
        name = "Firefox";
        color = "orange";
    }
    else if (agent.includes("Chrome")) {
        name = "Google";
        color = "green";
    }
    res.writeHead(200, { "content-type": "text/html;charset=utf-8" });
    res.end(`
        <div style="width: 400px; height: 400px; margin: 150px;">
    <div style="background-color: ${color} ; width: 100%; height: 5%;"></div>
    <br>
    <p>${name}</p>
    <br>
    ${agent}
</div>
        `)


})

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`)
});