const angka = [1, 2, 3, 4, 5];
let total = 0;

for (let i = 0; i < angka.length; i++) {
    console.log(angka[i]);
    total += angka[i];
}

console.log("── +");
console.log(total);