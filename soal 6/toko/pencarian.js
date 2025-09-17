export const cariProduk = (namaBarang, jenisBarang) => namaBarang.find((f) => 
    f.nama.toLowerCase().includes(jenisBarang.toLowerCase()))
