# 03 — Data Contracts, Database Schema & API: [Nama Produk]

## 1. Skema Database (Zero Floating-Point Moneta)
*Seluruh kolom nominal uang, kuota, dan timestamp wajib menggunakan `INTEGER` murni.*

```sql
-- Definisikan tabel database di sini (payment_transactions, licenses, license_activations, recovery_requests)
```

## 2. Kontrak Endpoint API / Antarmuka Data
### `POST /api/...`
- **Request Payload:** `{ ... }`
- **Response (200):** `{ ... }`
- **Error Handling (4xx/5xx):** `{ "error": "..." }` *(tanpa membocorkan `err.message` internal)*

## 3. Webhook Pembayaran, Multi-Tenant & Idempotency Guard
- **Validasi Signature:** [Algoritma HMAC SHA-512/SHA-256 dengan perbandingan *constant-time* (`timingSafeEqual`)]
- **Batas Payload & Fail-Closed:** Tolak payload melebihi batas ukuran aman (misal `> 1 MB` -> `413`), tolak jika secret belum terkonfigurasi (`503`), validasi kecocokan nominal integer.
- **Idempotency Key:** Jika transaksi sudah berstatus `PAID`, langsung kembalikan `200 OK` tanpa menerbitkan lisensi/kredit ganda.
- **Multi-Tenant Override:** [Opsional: header override URL notifikasi agar satu akun payment gateway bisa melayani banyak micro-SaaS]
- **Notifikasi Email Non-Blocking:** Pengiriman struk/token akses dijalankan asinkron melalui background queue atau context background execution runtime dalam blok `try/catch` agar kegagalan email tidak menggagalkan `200 OK` webhook.

## 4. Zero-Auth Licensing & Recovery (Opsional Sesuai Model Akses Produk)
- **Active Seat Rotation (FIFO):** [Atur batas perangkat/klien aktif & kuota rotasi per periode; pengecekan pasif tidak merotasi seat, aktivasi eksplisit/Magic Link mengizinkan rotasi FIFO]
- **Self-Serve Recovery:** Rate-limit per email (misal maks 3x/24 jam) dan selalu kembalikan `200 OK` generik (anti-enumerasi).
- **Magic Link & Offline Grace:** Bersihkan parameter token dari URL setelah dibaca (untuk klien web); batasi masa tenggang offline pada penyimpanan lokal (misal maks 3 hari sejak verifikasi terakhir).

## 5. Spesifikasi Format Input & Output
- **Input yang Diterima:** [Ekstensi, encoding, batas ukuran]
- **Output yang Dihasilkan:** [Format berkas/data keluaran & konvensi penamaan]