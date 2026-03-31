const timeLogger = (req, res) => {
    req.startTime = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - req.startTime;
        const timestamp = new Date().toLocaleTimeString();

        console.log(`[${timestamp}] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
    });
};

const server = createServer((req, res) => {
    // Odpalamy nasz logger
    timeLogger(req, res);

    // Symulacja losowego czasu pracy serwera (od 10 do 500ms)
    const workTime = Math.floor(Math.random() * 490) + 10;

    setTimeout(() => {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end(`Przetworzono zapytanie w ${workTime}ms (według symulacji)`);
    }, workTime);
});