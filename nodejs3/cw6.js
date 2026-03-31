const random = Math.floor(Math.random* 3000) + 1000
const wait = (val) => new Promise(resolve => setTimeout(() =>
     resolve(val)
, random));

const processData = async (list) => {
    // Pętla for...of respektuje await – zadania wykonają się po kolei
    for (const item of list) {
        const res = await wait(item);
        console.log("Przetworzono:", res);
    }
    console.log("Koniec pętli");
}

processData([10, 20, 30, 40]);