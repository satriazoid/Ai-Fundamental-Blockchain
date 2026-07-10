function hitungRataRataSiswa(dataSiswa) {
    if (!Array.isArray(dataSiswa)) {
        throw new Error("Parameter harus berupa array.");
    }

    if (dataSiswa.length === 0) {
        throw new Error("Array siswa tidak boleh kosong.");
    }

    let total = 0;

    for (const siswa of dataSiswa) {
        if (typeof siswa.nilai !== "number" || Number.isNaN(siswa.nilai)) {
            throw new Error(`Nilai milik ${siswa.nama || "siswa"} tidak valid.`);
        }

        total += siswa.nilai;
    }

    return total / dataSiswa.length;
}

// Contoh penggunaan
const siswa = [
    { nama: "Andi", nilai: 80 },
    { nama: "Budi", nilai: 90 },
    { nama: "Citra", nilai: 85 }
];

try {
    const rataRata = hitungRataRataSiswa(siswa);
    console.log("Rata-rata:", rataRata);
} catch (error) {
    console.error(error.message);
}