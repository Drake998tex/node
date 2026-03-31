const waitForSignal = (max) => {
    return new Promise((resolve, reject) => {
        let count = 0;
        const interval = setInterval(() => {
            console.log("Czekam... " + (count + 1));
            
            if (++count == 5) {
                clearInterval(interval);
                resolve("Sygnał odebrany!");
            }
            else if (count == max) {
                clearInterval(interval);
                reject("Przekroczono " + max + " sekund!!!")
            } 
        }, 1000);
    });
}

const run = async () => {
    try{
        console.log("Start procesu...");

        // Program zatrzyma się w tej linii na 5 sekund

        const res = await waitForSignal(10);

        // Ta linia wykona się dopiero po wywołaniu resolve()
        console.log("Wynik:", res);
    }
    catch (err){
        console.log("Wynik:", err);
    }
    
}

run();