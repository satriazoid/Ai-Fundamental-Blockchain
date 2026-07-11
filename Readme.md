# AI Fundamental Blockchain

Dokumentasi lengkap dari project pembelajaran blockchain yang dibagi menjadi beberapa fase, mulai dari dasar JavaScript, pembuatan token ERC-20, hingga pengembangan AMM sederhana dan interface web untuk swap token.

Project ini dirancang untuk membantu memahami alur belajar blockchain secara bertahap: dari konsep dasar, implementasi smart contract, hingga interaksi dengan aplikasi web.

---

## Ringkasan Proyek

Project ini terdiri dari tiga fase utama:

1. Fase 2 - Dasar JavaScript dan logika pemrograman
2. Fase 3 - Pembuatan dan deploy token ERC-20
3. Fase 4 - Pembuatan AMM sederhana dan antarmuka web

Setiap fase memiliki fokus pembelajaran yang berbeda, tetapi saling terhubung dalam satu alur besar: memahami blockchain, smart contract, token, dan DeFi.

---

## Tujuan Pembelajaran

Project ini bertujuan untuk mengenalkan:

- dasar pemrograman JavaScript untuk logika aplikasi
- konsep token digital standar ERC-20
- deployment smart contract ke jaringan testnet
- implementasi Automated Market Maker (AMM)
- integrasi smart contract dengan aplikasi web menggunakan React + wagmi

---

## Struktur Folder

```text
Ai-Fundamental-Blockchain/
├── Fase-2/
│   ├── Documentasi-fase-2.md
│   └── hitungRataRataSiswa.js
├── Fase-3/
│   ├── ApexToken.sol
│   ├── Documentasi-fase-3.md
│   ├── EthjktToken.sol
│   └── app/
├── Fase-4/
│   ├── README.md
│   ├── EthjktToken.sol
│   ├── SimpleAMM.sol
│   ├── TokenKu.sol
│   ├── app/
│   └── assets/
└── Readme.md
```

---

## Fase 2 - Dasar JavaScript

Fase ini fokus pada dasar pemrograman JavaScript dengan studi kasus menghitung rata-rata nilai siswa.

### Isi Utama

- file utama: [Fase-2/hitungRataRataSiswa.js](Fase-2/hitungRataRataSiswa.js)
- dokumentasi: [Fase-2/Documentasi-fase-2.md](Fase-2/Documentasi-fase-2.md)

### Konsep yang Dipelajari

- fungsi JavaScript
- pengolahan array of object
- validasi input
- penanganan error menggunakan throw dan try/catch

### Cara Menjalankan

Pastikan Node.js sudah terinstall, lalu jalankan:

```bash
node Fase-2/hitungRataRataSiswa.js
```

### Hasil yang Diharapkan

Program akan menghitung rata-rata nilai siswa dan menampilkan hasil melalui console.

---

## Fase 3 - Token ERC-20

Fase ini memperkenalkan konsep token digital berbasis smart contract dengan standar ERC-20.

### Isi Utama

- smart contract token: [Fase-3/ApexToken.sol](Fase-3/ApexToken.sol)
- token contoh pengajar: [Fase-3/EthjktToken.sol](Fase-3/EthjktToken.sol)
- dokumentasi: [Fase-3/Documentasi-fase-3.md](Fase-3/Documentasi-fase-3.md)

### Konsep yang Dipelajari

- pembuatan token ERC-20
- nama dan simbol token
- decimal token
- deployment ke jaringan Ethereum Sepolia
- transfer token antar wallet

### Tools yang Digunakan

- Remix IDE
- MetaMask
- Ethereum Sepolia Testnet
- Etherscan Sepolia

### Catatan Penting

Token yang dibuat menggunakan standar ERC-20 dan dapat di-deploy ke testnet untuk pengujian sebelum digunakan pada jaringan utama.

---

## Fase 4 - AMM dan Aplikasi Web

Fase ini merupakan tahap lanjutan yang menggabungkan smart contract dengan aplikasi front-end. Fokus utamanya adalah membangun pasar token sederhana menggunakan mekanisme AMM.

### Isi Utama

- token milik project: [Fase-4/TokenKu.sol](Fase-4/TokenKu.sol)
- token contoh pengajar: [Fase-4/EthjktToken.sol](Fase-4/EthjktToken.sol)
- kontrak AMM: [Fase-4/SimpleAMM.sol](Fase-4/SimpleAMM.sol)
- dokumentasi fase: [Fase-4/README.md](Fase-4/README.md)
- aplikasi web: [Fase-4/app](Fase-4/app)

### Konsep yang Dipelajari

- liquidity pool
- swap token
- mekanisme x*y=k
- approval token untuk pasar
- integrasi wallet dengan React dan wagmi

### Alur Kerja Fase 4

1. Deploy token milik project
2. Gunakan token ETHJKT sebagai pasangan token
3. Deploy kontrak AMM
4. Berikan approval kepada AMM
5. Tambahkan likuiditas
6. Lakukan swap token
7. Jalankan aplikasi web untuk interaksi visual

### Menjalankan Aplikasi Web

Masuk ke folder aplikasi:

```bash
cd Fase-4/app
npm install
npm run dev
```

Aplikasi ini menggunakan Vite, React, wagmi, dan viem.

---

## Prasyarat Umum

Sebelum menjalankan project ini, pastikan Anda telah menyiapkan:

- Node.js dan npm
- MetaMask
- akses ke jaringan Ethereum Sepolia
- beberapa ETH testnet untuk biaya gas
- Remix IDE untuk deploy smart contract

---

## Teknologi yang Digunakan

- JavaScript
- Node.js
- Solidity
- Remix IDE
- MetaMask
- Ethereum Sepolia
- React
- Vite
- wagmi
- viem

---

## Alur Belajar Keseluruhan

Project ini mengikuti urutan belajar berikut:

- memahami logika pemrograman dasar
- menerapkan logika tersebut ke dalam smart contract
- menghubungkan smart contract dengan aplikasi web
- memahami konsep DeFi secara praktis melalui AMM

Dengan demikian, pembaca tidak hanya melihat teori, tetapi juga ikut mengimplementasikan project nyata.

---

## Catatan Keamanan

Karena project ini melibatkan wallet dan transaksi blockchain, penting untuk:

- tidak membagikan seed phrase atau private key
- selalu menggunakan jaringan testnet saat belajar
- memeriksa alamat kontrak dan transaksi sebelum menandatangani
- berhati-hati dalam mengisi angka desimal token

---

## Kesimpulan

Repository ini merupakan dokumentasi pembelajaran blockchain yang komprehensif, mulai dari dasar pemrograman hingga implementasi token dan pasar token sederhana. Project ini cocok untuk dipakai sebagai referensi belajar mandiri maupun bahan presentasi.

Jika ingin mempelajari lebih lanjut, silakan buka dokumen masing-masing fase:

- [Fase-2/Documentasi-fase-2.md](Fase-2/Documentasi-fase-2.md)
- [Fase-3/Documentasi-fase-3.md](Fase-3/Documentasi-fase-3.md)
- [Fase-4/Documentasi-fase-4.md](Fase-4/Documentasi-fase-4.md)