const test01 = (callback, error) => {
    let x = Math.floor(Math.random() * 20)
    setTimeout(() => {
        if( x > 10)
        callback("Wynik dotarł");
    else {
        error("blad!!")
    }
    }, 1000);
}
const wyswietlWiadomosc = (tekst) => {
    console.log("Serwer mówi: " + tekst);
};

const wyswietlError = (error) => {
    console.error("masz: " + error);
};


// Przekazujemy funkcję jako argument 

test01(wyswietlWiadomosc, wyswietlError);