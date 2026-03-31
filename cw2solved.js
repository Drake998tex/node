import { createServer } from "http";

const logger = (req, isError = false) => {
    if (req.url == "/favicon.ico") return
    const time = new Date().toLocaleTimeString();
    const msg = `[${time}] ${req.method} na ${req.url}`;

    if (isError) {
        console.error(msg, "- AWARIA!");
    } else {
        // console.log drukuje standardowy tekst
        console.log(msg);
    }
};

const server = createServer((req, res) => {
    const adm = /^\/admin.*/
    const reg = /^\/admin\?password=1234$/
    try {
        if (req.url === "/error") {
            // Throw przerywa działanie i wpada do catch
            throw new Error("Błąd 1 symulowany przez throw new Error");
        }
        if (req.url === "/error2") {
            // Throw przerywa działanie i wpada do catch
            throw new Error("Błąd 2 symulowany przez throw new Error");
        }
        if (req.url === "/error3") {
            // Throw przerywa działanie i wpada do catch
            throw new Error("Błąd 3 symulowany przez throw new Error");
        }
        if(adm.test(req.url)){
            if (!reg.test(req.url)){
                throw new Error("Brak dostępu!!!") 
            }
                
        }

        logger(req);
        
        res.end("OK");

    } catch (err) {
        // wspólne miejsce do logowania błwdów - logujemy każdy błąd jako error (true)
        logger(req, true);

        // Opcjonalnie: logujemy sam komunikat błędu z throw
        console.error("Szczegóły błędu:", err.message);
        if (req.url !== "/admin?password=1234"){
            res.statusCode = 500;
        }
        else res.statusCode = 403
        res.end("Blad serwera");
    }
});

server.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});