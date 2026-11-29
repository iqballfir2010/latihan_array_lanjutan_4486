// Data awal perlengkapan kelas
const daftarBarang = [
    "Buku Tulis",
    "Pensil",
    "Penghapus",
    "Spidol"
];

// Barang yang akan ditambah, dicari, dan dihapus
const barangBaru = "Pulpen";
const barangDicari = "Penghapus";
const barangDihapus = "Spidol";

// Menampilkan data awal
console.log("=== PENGELOLAAN PERLENGKAPAN KELAS ===");

// length === 0 berarti Array kosong
if (daftarBarang.length === 0) {
    console.log("Daftar barang kosong.");
} else {
    for (let i = 0; i < daftarBarang.length; i++) {
        console.log(`${i + 1}. ${daftarBarang[i]}`);
    }
}

console.log(`Jumlah barang awal: ${daftarBarang.length}`);

// Menambahkan barang
console.log("\n[Tambah Barang]");

// Barang hanya ditambahkan jika namanya bukan string kosong
if (barangBaru !== "") {
    // push() menambah barang di akhir daftar
    daftarBarang.push(barangBaru);
    console.log(`${barangBaru} berhasil ditambahkan.`);
} else {
    console.log("Penambahan ditolak: nama barang tidak boleh kosong.");
}

// Mencari barang
console.log("\n[Pencarian Barang]");

// includes() memeriksa apakah barang tersedia
if (daftarBarang.includes(barangDicari)) {
    const indeksDicari = daftarBarang.indexOf(barangDicari);
    console.log(`${barangDicari} ditemukan pada indeks ${indeksDicari}.`);
} else {
    console.log(`${barangDicari} tidak ditemukan. Barang tidak tersedia.`);
}

// Menghapus barang
console.log("\n[Hapus Barang]");

// Cari posisi barang yang akan dihapus
const indeksDihapus = daftarBarang.indexOf(barangDihapus);

// -1 artinya barang tidak ditemukan
if (indeksDihapus !== -1) {
    // splice(posisi, 1) menghapus 1 barang
    daftarBarang.splice(indeksDihapus, 1);
    console.log(`${barangDihapus} berhasil dihapus.`);
} else {
    console.log(`Penghapusan ditolak: ${barangDihapus} tidak dapat dihapus karena tidak ditemukan.`);
}

// Menampilkan hasil akhir
console.log("\n=== DAFTAR BARANG TERBARU ===");

// length === 0 berarti Array kosong
if (daftarBarang.length === 0) {
    console.log("Daftar barang kosong.");
} else {
    for (let i = 0; i < daftarBarang.length; i++) {
        console.log(`${i + 1}. ${daftarBarang[i]}`);
    }
}

console.log(`\nTotal barang: ${daftarBarang.length}`);
