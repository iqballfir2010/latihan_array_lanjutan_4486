//Nama Siswa Yg Antri
const AntrianSiswa = ["Andi","Budi","Citra"];

//Tampilan Awal
console.log("==== ANTRIAN SISWA ====");
console.log(`Antrian Awal: ${AntrianSiswa}`);
console.log(`Jumlah Siswa: ${AntrianSiswa.length}`);

//Push Deni
AntrianSiswa.push("Deni");
console.log("\nSetelah Push('Deni');");
console.log(`${AntrianSiswa}`);

//Unshift Eka
AntrianSiswa.unshift("Eka");
console.log("\nSetelah unshift('Eka');");
console.log(`${AntrianSiswa}`);

//Siswa Pertama Dihapus
const SiswaPertamaDihapus =AntrianSiswa.shift();
console.log(`\nSiswa Yang Dihapus Dari Awal ${SiswaPertamaDihapus}`);
console.log(`${AntrianSiswa}`);

//Siswa terakhir Dihapus
const SiswaTerakhirDihapus =AntrianSiswa.pop();
console.log(`\nSiswa Yang Dihapus Dari Akhir ${SiswaTerakhirDihapus}`);
console.log(`${AntrianSiswa}`);

//Hasil Akhir
console.log("\n=== ANTRIAN AKHIR ===");
console.log(`Antrian Akhir: ${AntrianSiswa}`);
console.log(`Jumlah Siswa Terakhir: ${AntrianSiswa.length}`);




    
