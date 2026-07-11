# Fase 3 - Token ERC-20

Fase ini memperkenalkan konsep token digital dengan standar ERC-20 dan cara mendeploy smart contract ke jaringan testnet.

## Tujuan Fase

Pada fase ini, Anda belajar:

- membuat smart contract token ERC-20
- mengatur nama, simbol, dan desimal token
- deploy token ke jaringan Ethereum Sepolia
- melakukan transfer token antar wallet
- memahami dokumentasi transaksi dan kontrak

## File yang Tersedia

- [ApexToken.sol](ApexToken.sol) - smart contract token utama project
- [EthjktToken.sol](EthjktToken.sol) - contoh token dari pengajar
- [Documentasi-fase-3.md](Documentasi-fase-3.md) - dokumentasi lengkap fase 3

## Konsep Utama

### 1. ERC-20
ERC-20 adalah standar untuk token digital yang dapat dipindahkan dan digunakan pada blockchain Ethereum.

### 2. Smart Contract
Token dibuat menggunakan Solidity dan dapat dikontrol melalui fungsi seperti transfer, approve, dan balanceOf.

### 3. Deployment ke Testnet
Smart contract dapat di-deploy ke jaringan Sepolia untuk pengujian sebelum dipakai di jaringan utama.

### 4. Verifikasi Transaksi
Setiap deployment dan transfer memiliki alamat kontrak serta transaction hash sebagai bukti.

## Tools yang Digunakan

- Remix IDE
- MetaMask
- Ethereum Sepolia
- Etherscan
- OpenZeppelin

## Alur Kerja

1. Buat smart contract ERC-20
2. Compile di Remix
3. Deploy ke Sepolia menggunakan MetaMask
4. Simpan alamat kontrak dan transaction hash
5. Lakukan transfer token sebagai bukti fungsional

## Catatan Penting

Pastikan Anda menggunakan jaringan testnet dan tidak membagikan private key atau seed phrase.

## Kesimpulan

Fase 3 menjadi jembatan penting dari pemrograman dasar menuju pengembangan aplikasi DeFi dan kontrak pintar yang dapat berinteraksi langsung dengan blockchain.
