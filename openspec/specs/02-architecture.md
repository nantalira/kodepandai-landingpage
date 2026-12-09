# 02 — System Architecture & Privacy Boundaries: Kode Pandai (kodepandai.com)

## 1. Tech Stack Terkunci

- **Runtime & Package Manager:** Bun (`bun.lock`, terdeteksi otomatis oleh `Makefile` sebagai `STACK=bun`), Biome (`@biomejs/biome`) untuk _formatting/linting_, dan Vitest untuk pengujian unit & kontrak.
- **Antarmuka (Web UI & SSG):** React 19, TypeScript, Vite, Tailwind CSS v4 (`@theme inline`), dan React Router v7 Framework Mode (`ssr: false` dengan _build-time static prerendering_ untuk rute `/`, `/privacy`, `/terms`, `/refund`, serta `public/404.html`).
- **Acuan Visual & Aset:** Token warna, spasi, komponen, serta aset ikon/social card merujuk pada kanvas **Penpot (`Kode Pandai`)** (termasuk `OG Social Card 1200x630` dan `Brand Icons 32x32 / 64x64 / 180x180`). _Self-hosted variable fonts_ (`@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`).
- **Backend Edge & Hosting:** Cloudflare Pages (aset statis CDN berbiaya Rp0) + Cloudflare Pages Functions (`functions/api/contact.ts`) + Cloudflare Turnstile + Resend / Cloudflare Email Routing.

## 2. Data Privacy & Boundary Invariant

- **Zero-Tracking & Minimisasi Data:** Situs tidak menggunakan kuki pelacak iklan maupun analitik invasif. Data dari formulir `/api/contact` (nama, email, topik, pesan) hanya diteruskan ke kotak masuk dukungan resmi (`support@kodepandai.com`) tanpa disimpan ke database persisten di situs induk.
- **Zero Sensitive Data Leak:** Log fungsi edge dilarang mencetak isi pesan lengkap pengguna, alamat IP mentah, atau token rahasia (`TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`).
- **Resource Lifecycle:** Seluruh _event listener_ (seperti `prefers-color-scheme` media query, tombol Escape pada Modal QRIS, dan _timer_ indikator salin email) wajib dibersihkan pada hook `useEffect` _cleanup_ untuk mencegah kebocoran memori.

## 3. Production Security Boundaries (Stack-Agnostic)

- **Kebijakan CORS & Akses Jaringan Ketat:** Endpoint `POST /api/contact` membatasi `Access-Control-Allow-Origin` hanya ke `https://kodepandai.com` (dan `http://localhost:5173` saat mode pengembangan lokal). Tolak metode selain `POST`/`OPTIONS` dengan `405 Method Not Allowed`.
- **HTTP Security Headers (`public/_headers`):**
  - `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://challenges.cloudflare.com; base-uri 'self'; form-action 'self'; frame-ancestors 'none';`
  - `Referrer-Policy: no-referrer`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Error Hygiene & Fail-Closed:** Hilangkan `err.message` dan _stack trace_ internal dari respons HTTP `500`. Kembalikan `503 Service Unavailable` (_Fail-Closed_) apabila `TURNSTILE_SECRET_KEY` atau kredensial pengiriman email belum terkonfigurasi di environment produksi.

## 4. Batasan Performa & Reliabilitas

- **Target Performa:** Skor Lighthouse ≥ 99 pada kategori Performance, Accessibility (rasio kontras WCAG 2.1 AA terverifikasi dengan `--kp-text-muted: #85858F`), Best Practices, dan SEO.
- **Static & Offline Resilience:** Seluruh halaman utama dan halaman legal tersedia dalam bentuk berkas HTML statis pra-render sehingga tetap terbaca instan oleh bot indeksasi maupun _social preview_ tanpa bergantung pada eksekusi API. Jika `/api/contact` gagal dijangkau saat offline, input pengguna tetap utuh dan alamat `support@kodepandai.com` tetap dapat disalin secara lokal.
