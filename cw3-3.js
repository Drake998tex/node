const prepareMetadata = (req) => {
    // tworzymy na start jeden obiekt meta z pottrzebnymi potem danymi
    req.meta = {
        timestamp: Date.now(),
        ip: req.socket.remoteAddress,
        isAdmin: req.url.includes("admin=true")
    };
};

const logger = (req, err = null) => {
    if (req.url == "/favicon.ico") return
    const { timestamp, ip, isAdmin } = req.meta;
    const time = new Date(timestamp).toLocaleTimeString();

    if (err) {
        console.error(`[${time}] ALERT! IP: ${ip} próbował wejść bez uprawnień!`);
    } else {
        console.log(`[${time}] Log: IP ${ip}, Admin: ${isAdmin}`);
    }
};

const server = createServer((req, res) => {
    prepareMetadata(req);
    logger(req);

    res.setHeader("Content-Type", "application/json; charset=utf-8");

    try {
        if (req.url.includes("/secret")) {
            if (!req.meta.isAdmin) {
                throw new Error("Brak flagi admina w metadanych!");
            }
            res.end(JSON.stringify({ message: "Witaj w tajnym miejscu", metadata: req.meta }));
        } else {
            logger(req);
            res.end(JSON.stringify({ message: "Strona publiczna", Twój_IP: req.meta.ip }));
        }
    } catch (err) {
        logger(req, err);
        res.statusCode = 403;
        res.end(JSON.stringify({ error: err.message, meta: req.meta }));
    }
});