const prompt = require("prompt-sync")();

const banyak = parseInt(prompt("Jumlah nilai yang di hitung: "));
let total = 0;

for(let i = 1; i <= banyak; i++){
    let nilai = parseInt(prompt(`Masukan nilai ke-${i}: `));

    total += nilai;
}

const rataRata = total / banyak;

console.log("jumlah = ", total);
console.log("Rata-Rata = ", rataRata);