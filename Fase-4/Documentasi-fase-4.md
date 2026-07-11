# Fase 4 - AMM dan Aplikasi Web

Fase 4 adalah tahap lanjutan dari pembelajaran blockchain yang menggabungkan smart contract, token ERC-20, dan interaksi user melalui aplikasi web. Pada fase ini, Anda akan membangun pasar token sederhana menggunakan mekanisme Automated Market Maker (AMM) dan mengujinya secara langsung di jaringan testnet Sepolia.

## Tujuan Fase

Pada fase ini, Anda akan belajar:

- membuat dan mengelola pool likuiditas
- melakukan swap antar token
- memahami mekanisme x*y=k pada AMM
- menghubungkan smart contract ke aplikasi web
- memverifikasi hasil perhitungan secara on-chain

## File Penting di Fase Ini

- [TokenKu.sol](TokenKu.sol) - token milik Anda yang telah dibuat pada fase sebelumnya
- [EthjktToken.sol](EthjktToken.sol) - token contoh yang digunakan sebagai pasangan trading
- [SimpleAMM.sol](SimpleAMM.sol) - kontrak AMM untuk menyediakan likuiditas dan swap token
- [app](app) - antarmuka web berbasis React + wagmi

---

## Aturan Penting

Sebelum memulai, perhatikan hal-hal berikut:

- jangan pernah membagikan seed phrase atau private key
- gunakan jaringan Sepolia saat belajar
- pastikan dompet Anda memiliki cukup ETH testnet untuk biaya gas
- selalu verifikasi angka sebelum menandatangani transaksi

> Prinsip utama fase ini adalah: jangan percaya pada perkiraan AI sebelum dibandingkan dengan hasil kontrak on-chain.

---

## Babak 1 - Bangun Pasar Token

Babak ini berfokus pada pembuatan pasar yang benar-benar dapat digunakan untuk swap token.

### 1. Persiapan Awal

Siapkan hal-hal berikut:

- alamat kontrak token Anda dari fase sebelumnya
- Remix IDE
- MetaMask terhubung ke jaringan Sepolia
- saldo ETH testnet yang cukup

### 2. Jejak Angka Desimal

Token ERC-20 pada Ethereum menggunakan 18 desimal. Jadi angka seperti 1000 token harus ditulis dalam satuan wei:

```text
1 token      = 1000000000000000000
100 token    = 100000000000000000000
1000 token   = 1000000000000000000000
```

Kesalahan jumlah nol akan menyebabkan hasil swap salah atau bahkan tidak berjalan.

---

## Checkpoint 1 - Ambil Modal ETHJKT

ETHJKT adalah token pasangan yang sudah tersedia dan terverifikasi di Etherscan.

Alamat yang digunakan:

```text
0x7E96fed902B0A26b62DA78e8112253920Fc55936
```

Langkah:

1. Buka Remix dan pilih tab Deploy & Run
2. Masukkan alamat ETHJKT pada kolom At Address
3. Klik At Address untuk memuat kontraknya
4. Panggil fungsi mint dengan jumlah yang sesuai
5. Konfirmasi transaksi di MetaMask

Tujuan dari checkpoint ini adalah agar Anda memiliki token pasangan untuk modal likuiditas.

---

## Checkpoint 2 - Deploy Kontrak AMM

Kontrak [SimpleAMM.sol](SimpleAMM.sol) digunakan untuk membuat pasar token.

Pada saat deployment, masukkan dua alamat token dengan urutan yang benar:

- _TOKENA = alamat token Anda
- _TOKENB = alamat ETHJKT

Pastikan urutannya benar, karena kesalahan akan membuat pool mengarah ke token yang salah secara permanen.

---

## Checkpoint 3 - Berikan Approval ke AMM

Pasar tidak bisa menarik token dari dompet Anda tanpa izin.

Gunakan fungsi approve pada kedua token untuk memberikan izin kepada AMM.

Contoh konsep:

```solidity
approve(<ALAMAT_AMM>, 1000000000000000000000000)
```

Jika approval belum diberikan, transaksi addLiquidity atau swap bisa gagal dengan error insufficient allowance.

---

## Checkpoint 4 - Tambahkan Likuiditas

Setelah approval diberikan, Anda dapat mengisi pool dengan dua token.

Contoh:

```text
addLiquidity(1000000000000000000000, 1000000000000000000000)
```

Artinya Anda menyetorkan 1000 token A dan 1000 token B ke pool.

Setelah berhasil, cek nilai reserveA dan reserveB. Jika semuanya berjalan benar, kedua nilai akan sama pada tahap awal.

---

## Checkpoint 5 - Lakukan Swap

Setelah pool terisi, Anda bisa melakukan swap token.

Langkah yang umum dilakukan:

1. hitung perkiraan hasil dengan getAmountOut
2. jalankan fungsi swapAforB
3. lihat perubahan reserveA dan reserveB
4. cek saldo token Anda di MetaMask

Tujuan dari checkpoint ini adalah memastikan pasar benar-benar berjalan dan transaksi tercatat di blockchain.

---

## Babak 2 - Bukti Pemahaman

Babak kedua menilai apakah Anda benar-benar memahami apa yang Anda bangun, bukan hanya berhasil menjalankannya.

### 1. Jelaskan Kontrak dengan Bahasa Sederhana

Anda diharapkan mampu menjelaskan:

- apa itu token ERC-20
- apa fungsi transfer dan approve
- apa arti pool likuiditas
- apa yang dilakukan addLiquidity dan swap

### 2. Buktikan Mekanisme x*y=k

Catat nilai reserveA dan reserveB sebelum dan sesudah swap. Hitung ulang hasil perkaliannya:

```text
k_sebelum = reserveA * reserveB
k_sesudah = reserveA * reserveB
```

Karena ada fee, nilai k biasanya naik sedikit setelah swap.

### 3. Bandingkan dengan AI

Gunakan hasil dari AI dan bandingkan dengan hasil kontrak melalui getAmountOut. Ini adalah latihan penting untuk membangun kebiasaan verifikasi, bukan sekadar menerima jawaban otomatis.

---

## Checkpoint 6 - Jelaskan Kontrak dengan Bahasa Manusia

Tuliskan penjelasan Anda secara singkat dalam bentuk log pemahaman:

- apa fungsi TokenKu
- apa arti fungsi approve
- apa arti pool pada AMM
- apa yang terjadi saat swap

---

## Checkpoint 7 - Verifikasi x*y=k

Langkah yang harus dilakukan:

1. baca reserveA dan reserveB sebelum swap
2. catat hasil perkaliannya
3. lakukan swap kecil
4. baca reserveA dan reserveB sesudah swap
5. bandingkan hasilnya

---

## Checkpoint 8 - Uji AI Swap Advisor

Bandingkan hasil prediksi AI dengan hasil actual dari kontrak.

Langkah:

1. ambil reserveIn dan reserveOut dari AMM
2. berikan data tersebut ke AI
3. minta perkiraan token yang diterima beserta price impact
4. bandingkan dengan hasil getAmountOut

Tujuan dari latihan ini adalah melatih kemampuan verifikasi dan menghindari kesalahan karena mengandalkan AI secara mentah.

---

## Checkpoint 9 - Bonus: Market Vibe

Anda dapat membuka tab Events pada Etherscan untuk melihat transaksi swap yang terjadi. Dari data transaksi tersebut, Anda bisa meminta AI membuat ringkasan suasana pasar secara santai.

Ini hanya sebagai latihan analisis, bukan saran investasi.

---

## Stretch - Aplikasi Web

Selain kontrak, fase ini juga menyediakan antarmuka web sederhana untuk berinteraksi dengan AMM.

### Menjalankan Aplikasi

Masuk ke folder aplikasi:

```bash
cd Fase-4/app
npm install
npm run dev
```

File yang biasanya perlu disesuaikan adalah [app/src/config.ts](app/src/config.ts) atau [app/config.ts](app/config.ts), tergantung struktur project Anda.

### Yang Bisa Dilakukan

- connect wallet
- melihat pool likuiditas
- melakukan swap token lewat UI
- mengamati interaksi antara frontend dan kontrak

---

## Log Pemahaman Wajib

Buat file log berisi jawaban dari pertanyaan berikut:

1. Apa itu DeFi dan apa bedanya dengan bank?
2. Fungsi apa saja yang diberikan ERC-20 dan mengapa swap membutuhkan approve?
3. Tampilkan bukti x*y=k sebelum dan sesudah swap
4. Seberapa berbeda hasil AI dibandingkan getAmountOut?
5. Apa itu slippage dan kapan ia bisa merugikan?

---

## Take Home

Tugas akhir dari fase ini:

- demonstrasikan pasar token Anda bekerja
- tampilkan minimal satu transaksi swap
- simpan screenshot, alamat kontrak, dan hasil log pembelajaran
- unggah project ke GitHub beserta dokumentasi yang jelas

---

## Kesimpulan

Fase 4 menghubungkan semua konsep yang telah dipelajari sebelumnya: token, smart contract, likuiditas, transaksi, dan aplikasi web. Dengan menyelesaikan fase ini, Anda tidak hanya membuat kontrak yang berjalan, tetapi juga memahami cara kerja pasar digital secara praktis.
