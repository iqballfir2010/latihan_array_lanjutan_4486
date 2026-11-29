const DaftarBuku = [
 "HTML Dasar",
 "CSS Dasar",
 "JavaScript Dasar",
 "PHP Dasar"
];

console.log("=== DAFTAR BUKU SEBELUM PERUBAHAN ===");
console.log(DaftarBuku);

//Ganti "CSS Dasar" menjadi "CSS Modern"
const indeksCss = DaftarBuku.indexOf("CSS Dasar");
console.log(`\nIndeks "CSS Dasar": ${indeksCss}`);

if (indeksCss !== -1) {
    DaftarBuku.splice(indeksCss, 1, "CSS Modern");
    console.log('"CSS Dasar" diganti menjadi "CSS Modern".');
} else {
    console.log('"CSS Dasar" tidak ditemukan.');
}

//Tambah "Git Dasar" setelah "JavaScript Dasar"
const indeksJs = DaftarBuku.indexOf("JavaScript Dasar");

if(indeksJs !== -1) {
    DaftarBuku.splice(indeksJs + 1, 0, "Git Dasar");
    console.log('"Git Dasar" ditambahkan setelah "JavaScript Dasar".');
} else {
    console.log('"JavaScript Dasar" tidak ditemukan.');
}

//Hapus "PHP Dasar"
const indekPhp = DaftarBuku.indexOf("PHP Dasar");

if(indekPhp !== -1){
   DaftarBuku.splice(indekPhp, 1);
   console.log('"PHP Dasar" dihapus.');
} else {
    console.log('"PHP Dasar" tidak ditemukan');
}

console.log("\n=== DAFTAR BUKU SETELAH PERUBAHAN ===");
console.log(DaftarBuku);
console.log(`Jumlah Buku Tersisa : ${DaftarBuku.length}`);
