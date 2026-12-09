# 03 — Data Contracts & API Interfaces: Kode Pandai (kodepandai.com)

## 1. Skema Database (Zero Database Architecture)

_Repositori `kodepandai.com` tidak menggunakan database persisten (D1/SQL)._ Seluruh katalog produk dikelola secara deklaratif melalui konstanta TypeScript bertipe ketat (`src/data/products.ts`) dan seluruh parameter batas ukuran/kuota menggunakan bilangan bulat (`INTEGER`) murni.

## 2. Kontrak Endpoint API (`POST /api/contact`)

Digunakan oleh formulir **Dukungan Asinkron (`#kontak`)** pada `functions/api/contact.ts` sesuai tata letak dan _state_ pada **Penpot** (`Desktop — Dark Precision`, `Mobile — Dark Precision`, serta `Card — Support Sent Confirmation`).

### Request Payload (`application/json`)

```json
{
	"name": "Budi Santoso",
	"email": "budi@perusahaan.co.id",
	"topic": "billing_verification",
	"message": "Mohon konfirmasi transaksi QRIS Order ID STX-20261209-001.",
	"turnstileToken": "<cloudflare-turnstile-response-token>",
	"company_website": ""
}
```

- **Aturan Validasi Input:**
  - `name`: String wajib, `2` s/d `100` karakter (setelah `trim()`).
  - `email`: Format email valid wajib, maksimal `160` karakter.
  - `topic`: Enum ketat salah satu dari `"billing_verification"`, `"sanitax_support"`, `"privacy_request"`, atau `"security_other"`.
  - `message`: String wajib, `10` s/d `2000` karakter.
  - `turnstileToken`: String non-kosong wajib (diverifikasi ke `https://challenges.cloudflare.com/turnstile/v0/siteverify`).
  - `company_website` (_Honeypot_): Wajib kosong (`""` atau `undefined`). Jika terisi, kembalikan `200 OK` palsu secara senyap tanpa mengirim email.

### Response (200 OK)

```json
{
	"ok": true,
	"referenceId": "KP-2026-8841",
	"estimatedReply": "1-2 business days"
}
```

### Error Handling (4xx / 5xx)

- `400 Bad Request`: `{ "ok": false, "error": "INVALID_INPUT", "message": "Periksa kembali isian formulir Anda." }`
- `403 Forbidden`: `{ "ok": false, "error": "CAPTCHA_FAILED", "message": "Verifikasi keamanan gagal. Silakan coba lagi." }`
- `413 Payload Too Large`: `{ "ok": false, "error": "PAYLOAD_TOO_LARGE" }` (jika ukuran _body_ > `16384` byte / 16 KB).
- `503 Service Unavailable`: `{ "ok": false, "error": "SERVICE_UNAVAILABLE" }` (_Fail-Closed_ jika `TURNSTILE_SECRET_KEY` atau `RESEND_API_KEY` kosong).
- `502 Bad Gateway`: `{ "ok": false, "error": "DELIVERY_FAILED", "message": "Gagal mengirim pesan sementara. Silakan salin support@kodepandai.com." }` _(tanpa membocorkan `err.message` internal)_.

## 3. Webhook Pembayaran & Multi-Tenant QRIS Alignment

- Situs induk `kodepandai.com` **tidak memproses pembayaran langsung**, melainkan berperan sebagai dokumentasi verifikasi bagi pembayaran yang diproses pada subdomain aplikasi (`*.kodepandai.com`, seperti `sanitax.kodepandai.com`) dengan deskriptor resmi **KODE PANDAI** (termasuk tampilan lightbox `Modal — Official QRIS KODE PANDAI` di Penpot).
- Setiap subdomain aplikasi wajib menggunakan awalan (_prefix_) `order_id` unik (contoh: `STX-...` untuk SaniTax) agar notifikasi transaksi dari satu akun Midtrans QRIS terisolasi dengan aman.

## 4. Kontrak Rute Statis (SSG Prerendered Routes)

Seluruh struktur dan tata letak rute mengacu pada kanvas **Penpot (`Kode Pandai`)**:

- `/` — Halaman Utama (`Desktop — Dark Precision (1440px)`, `Desktop — Swiss-Grid Light (1440px)`, dan `Mobile — Dark Precision (390px)`).
- `/privacy` — Kebijakan Privasi Payung (`Legal — Privacy Policy (/privacy)`).
- `/terms` — Syarat Layanan Payung (`Legal — Terms of Service (/terms)`).
- `/refund` — Kebijakan Pengembalian Dana (`Legal — Refund Policy (/refund)`, memuat aturan _Final & Non-Refundable_ + 3 pengecualian teknis).
- `/404` (`public/404.html`) — Halaman _Not Found_ statis (`Utility — 404 Not Found (/404)`) dengan status HTTP `404`.

## 5. Spesifikasi Input & Output Kontak

- **Input yang Diterima:** JSON UTF-8 maksimal `16 KB` (`16384` byte) dengan sanitasi karakter kontrol dan _HTML entity escaping_ sebelum disusun ke badan email dukungan.
- **Output yang Dihasilkan:** Email transaksional terformat bersih ke `support@kodepandai.com` dengan header `Reply-To` mengarah ke alamat email pengirim dan subjek `[Kode Pandai - <Topic>] <ReferenceId>`.
