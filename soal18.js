const prompt = require("prompt-sync")();

const a = Number(prompt("Masukan angka: "));

for (let i = 1; i <= 10; i++) {
    console.log(`${a} x ${i} = ${a * i}`);
}