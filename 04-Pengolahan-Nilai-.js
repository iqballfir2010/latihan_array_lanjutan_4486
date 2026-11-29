// Data nilai siswa dan batas nilai tuntas
const nilaiUlangan = [78, 60, 95, 72, 88, 75];
const batasTuntas = 75;

// mulai dari 0, memakai let karena nilainya berubah
let jumlahTuntas = 0;
let jumlahBelumTuntas = 0;

console.log("=== DAFTAR NILAI ULANGAN ===");

// Tampilkan nilai dan nomor urut siswa
for (let i = 0; i < nilaiUlangan.length; i++) {
    console.log("Siswa " + (i + 1) + ": " + nilaiUlangan[i]);
}
//periksa nilai satu persatu dari dalam array dan mencocokan dengan batastuntas
for (const nilai of nilaiUlangan) {
    // Nilai 75 ke atas dihitung tuntas, selain itu belum tuntas
    if (nilai >= batasTuntas) {
        // ++ menambah penghitung sebanyak 1
        jumlahTuntas++;
    } else {
        jumlahBelumTuntas++;
    }
}

// Tampilkan hasil rekapitulasi
console.log("=== REKAPITULASI ===");
console.log("Jumlah Siswa: " + nilaiUlangan.length);
console.log("Jumlah Tuntas: " + jumlahTuntas);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);