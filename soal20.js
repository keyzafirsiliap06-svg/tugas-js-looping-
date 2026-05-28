const prompt = require("prompt-sync")();

const a = parseInt(prompt("Masukan angka: "));

process.stdout.write("*\t");

for(let i = 1; i <= a; i++){
    process.stdout.write(i + "\t");
}

console.log();

for(let i = 1; i <= a; i++){
    process.stdout.write(i + "\t");

    for(let j = 1; j <= a; j++){
        process.stdout.write((i * j)+ "\t");
    }

    console.log();
}