# 02 — System Architecture & Privacy Boundaries: [Nama Produk]

## 1. Tech Stack Terkunci
- **Runtime & Package Manager:** [misal: Bun / Go / Rust / Python / Node]
- **Antarmuka (Web UI / API / CLI):** [misal: React + Tailwind CSS / REST API Hono / CLI]
- **Backend & Database:** [misal: Serverless Edge / VPS + SQLite / Postgres]
- **Payment Gateway & Email:** [misal: Midtrans / Dodo Payments / Lemon Squeezy + Transactional Email]

## 2. Data Privacy & Boundary Invariant
- **Isolasi Data Mentah:** [Jelaskan apakah 100% client-side / 0-byte upload atau terenkripsi di server/edge tanpa logging payload sensitif]
- **Resource Lifecycle:** [Aturan cleanup worker, stream, koneksi, interval, atau timer saat selesai/dibatalkan]

## 3. Production Security Boundaries (Stack-Agnostic)
- **Kebijakan CORS & Akses Jaringan Ketat:** Batasi `Access-Control-Allow-Origin` hanya ke domain produksi yang sah dan origin dev lokal (dilarang menggunakan wildcard `*` pada endpoint mutasi atau otentikasi).
- **HTTP Security Headers (Khusus Web / HTTP Edge):** Pasang header keamanan ketat setara platform hosting/reverse proxy/middleware HTTP yang digunakan (`Content-Security-Policy` — termasuk `worker-src 'self' blob:` jika memakai inline Web Worker — `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, dan `X-Frame-Options: DENY`).
- **Error Hygiene & Fail-Closed:** Hilangkan `err.message` dan stack trace internal dari respons HTTP `500`, serta kembalikan `503 Service Unavailable` (*Fail-Closed*) jika secret atau kredensial kritis belum terkonfigurasi.

## 4. Batasan Performa & Reliabilitas
- **Target Latensi / Throughput:** [misal: Pemrosesan berkas X MB < Y detik]
- **Offline / Fault Resilience:** [Perilaku saat jaringan terputus atau layanan pihak ketiga gagal]