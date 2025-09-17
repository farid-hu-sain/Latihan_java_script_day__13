
import { cariProduk } from "./toko/index.js";

const produk = [
  { nama: "Laptop Gaming", harga: 15000000 },
  { nama: "Smartphone", harga: 5000000 },
  { nama: "Headset", harga: 700000 },
];

const hasil = cariProduk(produk, "Laptop");
console.log("Hasil pencarian:", hasil);

