import { createServer } from "http";
import tracer from "tracer";

const PORT = 3000;
const server = createServer((req, res) => {
    const logger = tracer.colorConsole();

    // Ważne: decodeURI pozwala na obsługę polskich znaków w URL (np. /zieleń)
    const url = decodeURI(req.url.toLowerCase());
    // console.log(`adres żądania: ${req.url}`)
 //   let contentType = "text/html; charset=utf-8";
    let content = "";
  //  const agent = req.headers["user-agent"]
    switch (url) {
        case "/zieleń":
            logger.info('uzytkownik wszedl w zielen')
            content = `<h1>STATUS: <h1/>
        <h1 style="color:green">OK!</h1>`
        
       
            break;
        case "/czerwień":
            logger.error('uzytkownik wszedl w czerwień')
            content = `<h1>STATUS: <h1/>
        <h1 style="color:red">OK!</h1>`
            break;
        case "/dane":
            logger.warn('uzytkownik wszedl w dane')
            content = `
        {
  "status": "ok",
  "message": "To jest format json",
  "info": "${agent}",
}`
            break;
        default:
            logger.log("Nieznana ścieżka: " + url);
        // zwróć instrukcję dla użytkownika
    }

   

    res.end(content);


})

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`)
});