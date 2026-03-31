const dice = () => {
    return new Promise((resolve, reject) => {
        const num = Math.floor(Math.random() * 5) + 1;
        num > 2 ? resolve("Sukces: " + num) : reject("Błąd: " + num);
    });
}

const playOnce = async () => {
    try {
        const result = await dice();
        console.log("Wynik rzutu:", result);
    } catch (error) {
        console.error("Niestety wystąpił:", error);
    }
}

const multiThrow = async () => {
    for(i=1; i<=3; i++){
        if(i==1){
            console.log("Rozpoczynamy serie 3 rzutow")
        }
        console.log("Rzut: " + i)
        try {
            const result = await dice();
            
            console.log("Wynik rzutu:", result);
        } catch (error) {
            console.error("Niestety wystąpił:", error);
            if(i!=3){
                console.log("mimo błedu petla leci dalej")
            }
        }
    }
    console.log("seria rzutow zakonczona")
}

multiThrow();