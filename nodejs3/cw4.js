import { readFile } from "fs";

const readAsync = (path) => {
    return new Promise((resolve, reject) => {
        // readFile to asynchroniczna funkcja Node.js
        readFile(path, (err, data) => {
            if (err) {
                // Jeśli wystąpi błąd (np. brak pliku), "odrzucamy" obietnicę
                reject("Problem podczas ładowania konfiguracji: Brak pliku!");
            } else {
                // Jeśli się uda, "rozwiązujemy" obietnicę, zwracając treść pliku
                resolve(data.toString());
               
            }
        });
    });
}  


//const x = "[7,8,9]"




const czytaj = async () => {

    
    const read = await readAsync("config.json")
    const parse = JSON.parse(read)
    console.log("Dane po parsowaniu: Nazwa serwera: " + parse.serverName + " darkmode: " + parse.features.darkMode)
}

czytaj()