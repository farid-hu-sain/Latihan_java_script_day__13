
export default {

  hitungJumlah: (judul) => judul.length,

  cariBuku: (judul, pengarang) =>
    judul.find((b) => b.pengarang.toLowerCase() === pengarang.toLowerCase()),

  bukuTebal: (judul) => judul.filter((b) => b.halaman > 300),
};
