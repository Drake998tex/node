import { createServer } from "http";

const addTimestamp = (req) => {
    req.startTime = Date.now();
};

const server = createServer((req, res) => {
    addTimestamp(req);

    // Symulacja pracy serwera...
    setTimeout(() => {
        const duration = Date.now() - req.startTime;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end(`Serwer pracował przez: ${duration}ms`);
    }, 100);
});
server.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});