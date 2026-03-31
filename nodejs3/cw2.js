const test02 = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Wynik po 1 sekundzie"), 1000);
    });
}
const wait= (ms) => {
    let sec =  ms*1000
    return new Promise((resolve) => {
        setTimeout(() => resolve("Dodtakowe " + ms ), sec);
    });
}

const check = async () => {
    
    console.log("Czekam...");
    const w = await wait(2)
   // console.log(w)
    const info = await test02();
    console.log(info);
}

check();