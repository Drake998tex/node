import { createServer } from "http";
const PORT = 3000;
const server = createServer((req, res) => {
    // parametr res oznacza obiekt odpowiedzi serwera (response)
    // parametr req oznacza obiekt żądania klienta (request)
    console.log("request");

    const baseUrl = `http://${req.headers.host}`;
    const myUrl = new URL(req.url, baseUrl);
    console.log("myUrl:", myUrl);
    console.log("baseUrl:", baseUrl);
    const name = myUrl.searchParams.get("name");
    const age = myUrl.searchParams.get("age");


    console.log("nazywam sie " + name)
    console.log("mam lat " + age)
    res.end(`
        <h1>Nazwywam sie ${name}, mam ${age} lat.`)
    

})

server.listen(3000, () => {
    console.log(`serwer startuje na porcie ${PORT}`)
});