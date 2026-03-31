import { createServer } from "http";

const logger = (req) => {
    if (req.url == "/favicon.ico") return
    if(req.url == "/error"){
        console.log(`[${new Date().toLocaleTimeString()}] BŁĄD!!! : na ${req.url}`);
    }
    else{
        console.log(`[${new Date().toLocaleTimeString()}] ${req.method} na ${req.url}`);
    }
   
};

const server = createServer((req, res) => {
    logger(req); // Ręczne wywołanie middleware
    res.end("Logger zadziałał - zobacz konsolę serwera");
});

server.listen(3000, () => console.log("start"));