import { createServer } from "http";
const PORT = 3000;
const server = createServer((req, res) => {
   // console.log(`adres żądania: ${req.url}`)
    console.log(JSON.stringify(req.rawHeaders, null, 5))
    console.log(JSON.stringify(req.headers, null, 5))
    if(req.url == "/"){
        res.writeHead(200, { "content-type": "text/html;charset=utf-8" })
        res.end(`
        <ul>
          <li><a href="/headers">Zobacz: headers (Obj)</a></li>
          <li><a href="/raw-headers">Zobacz: rawHeaders (tablica)</a></li>
        </ul>
        <br>
        <p>Dane zostaną zwrócone w formacie JSON</p>
        `);
        //res.end(JSON.stringify(req.headers, null, 5))
    }
    else if (req.url == "/headers"){
        res.writeHead(200, { "content-type": "application/json;charset=utf-8" })
        res.end(JSON.stringify(req.headers, null, 5))

    }
    else if (req.url =="/raw-headers"){
        res.writeHead(200, { "content-type": "application/json;charset=utf-8" })
        res.end(JSON.stringify(req.rawHeaders, null, 5))

    }
    
})

server.listen(PORT, () => {
    console.log(`serwer startuje na porcie ${PORT}`)
});