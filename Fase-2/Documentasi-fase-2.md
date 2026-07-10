# README

## Hands-on 1: Pembuatan Fungsi JavaScript

### Deskripsi

Proyek ini berisi sebuah fungsi JavaScript untuk menghitung rata-rata nilai siswa dari sebuah array of object. Fungsi dilengkapi dengan penanganan error agar lebih aman ketika menerima data yang tidak valid.

## Struktur Data

Setiap data siswa memiliki format berikut:

```javascript
{
    nama: "Andi",
    nilai: 80
}
```

Contoh array:

```javascript
const siswa = [
    { nama: "Andi", nilai: 80 },
    { nama: "Budi", nilai: 90 },
    { nama: "Citra", nilai: 85 }
];
```

## Fungsi

```javascript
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
```

## Cara Menjalankan

1. Simpan kode ke dalam file `index.js`.
2. Pastikan Node.js sudah terpasang.
3. Jalankan perintah berikut pada terminal:

```bash
node index.js
```

## Contoh Penggunaan

```javascript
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
```

## Contoh Output

```
Rata-rata: 85
```

## Penanganan Error

Fungsi akan menampilkan error apabila:

* Parameter bukan berupa array.
* Array kosong.
* Properti `nilai` bukan bertipe `number`.
* Nilai berupa `NaN`.

Contoh:

```javascript
hitungRataRataSiswa([]);
```

Output:

```
Error: Array siswa tidak boleh kosong.
```

## Teknologi

* JavaScript (ES6)
* Node.js

## Tujuan

* Menghitung rata-rata nilai siswa.
* Menerapkan validasi input.
* Menerapkan penanganan error menggunakan `throw new Error()`.
* Memberikan contoh dokumentasi sederhana untuk sebuah fungsi JavaScript.
