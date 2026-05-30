console.log("File: main.js");

let temperaturaEsterna = prompt("Quanti gradi ci sono fuori?");
let temp = Number(temperaturaEsterna);
let piove = prompt("Sta piovendo? (si/no)");

if
    (temp < 15 && piove === "si") {
    console.log("Metti impermeabile");
}

else if (temp < 15 && piove === "no") {
    console.log("Metti giacca")

}

else {
    let temp = 15;
    console.log("Vai leggero!");
}