
export default {
  cekEmail: (email) => email.includes("@"),
  cekTelepon: (nomor) => nomor.length > 9,
  cekUsia: (usia) => usia > 17,
};

