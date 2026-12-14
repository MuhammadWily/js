let harga = [5000, 10000, 15000, 20000];
let total = 0;

for(let i = 0; i < harga.length; i++){
    total += harga[i];
}
if (total >= 50000){
    total = total -(total * 0.10)
    console.log("Total harga: " + total + ". anda mendapatkan diskon 10%")
} else {
    console.log("Total harga: " + total + ". anda tidak mendapatkan diskon")
}