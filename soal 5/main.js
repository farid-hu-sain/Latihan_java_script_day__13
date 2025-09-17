// main.js
import bukuUtils from "./buku.js";

const koleksi = [
  { judul: "Laskar Pelangi", pengarang: "Andrea Hirata", halaman: 529 },
  { judul: "Bumi Manusia", pengarang: "Pramoedya Ananta Toer", halaman: 368 },
  { judul: "Filosofi Kopi", pengarang: "Dewi Lestari", halaman: 147 },
  { judul: "Negeri 5 Menara", pengarang: "Ahmad Fuadi", halaman: 423 },
];

console.log("Jumlah buku:", bukuUtils.hitungJumlah(koleksi));

console.log("Cari buku:", bukuUtils.cariBuku(koleksi, "Ahmad Fuadi"));

console.log("Buku tebal:", bukuUtils.bukuTebal(koleksi));
