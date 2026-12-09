# 01 — Product Requirements Document (PRD): Kode Pandai (kodepandai.com)

## 1. Ringkasan Produk & Unbundled Value Proposition

- **Masalah Inti:** Pengguna sub-produk (seperti SaniTax) dan tim _compliance_ payment gateway (Midtrans QRIS / Dodo Payments) membutuhkan verifikasi instan atas identitas resmi merchant **KODE PANDAI**, jaringan domain `*.kodepandai.com`, kebijakan hukum payung, serta kanal dukungan asinkron yang bersih tanpa birokrasi agensi.
- **Unbundled Value Proposition:** Portal resmi _independent software studio & digital product lab_ yang ultra-ringan, 100% _self-serve_, dan berperan sebagai jangkar kepercayaan (_trust anchor_) terpusat untuk seluruh ekosistem utilitas web mandiri di bawah `*.kodepandai.com`.
- **Acuan Desain Visual:** Seluruh tata letak, hierarki tipografi, rasio jarak, dan komponen UI mengacu langsung pada file desain **Penpot (`Kode Pandai`)** di seluruh _page_ (`Desktop Dark & Light`, `Legal & Utility Pages`, dan `Mobile, Modals & Brand Assets`).
- **Target Persona (ICP):**
  1. **Pembeli & Pengguna Sub-Produk (`*.kodepandai.com`):** Wajib pajak, staf operasional, dan profesional yang memverifikasi legitimasi nama tagihan QRIS **KODE PANDAI** atau mencari utilitas kerja cepat.
  2. **Tim Uji Tuntas (_Underwriting / Compliance_) Payment Gateway & MoR:** Reviewer Midtrans Indonesia dan Dodo Payments yang memeriksa kelengkapan halaman publik (`/privacy`, `/terms`, `/refund`, kontak terpantau, dan deskripsi produk) tanpa login.

## 2. Alur Interaksi & 4-State Definition

_Diterapkan pada antarmuka interaktif utama sesuai desain di Penpot (Formulir Dukungan Asinkron `#kontak`, Modal Verifikasi QRIS, dan Filter Katalog Produk):_

1. **Empty / Ready State:**
   - Halaman merender HTML statis instan (SSG) dengan tema mengikuti `prefers-color-scheme` (_Dark Precision_ `#101013` atau _Swiss-Grid Light_ `#FAFAFA`).
   - Formulir dukungan menampilkan 4 input siap isi (_Nama_, _Email_, _Topik_, _Pesan & ID Transaksi Opsional_), widget Cloudflare Turnstile aktif, dan tombol _Salin Email_ (`support@kodepandai.com` dirakit di sisi klien).
   - Kartu produk Bento menampilkan **SaniTax (`LIVE`)** sebagai _featured card_ (`col-span-2`) dengan _Border Beam_ & _Card Spotlight_, kartu **Trusted Payments (`KODE PANDAI` + pemicu Modal Lightbox QRIS)**, kartu **Open Source (`@kodepandai`)**, serta slot _Beta_ & _Upcoming_.
2. **Processing / Loading State:**
   - Saat formulir dikirim, tombol _Kirim Pesan_ dinonaktifkan dengan indikator status pengiriman yang jelas tanpa menghapus isi input; filter kategori produk dan _toggle_ tema/bahasa (ID/EN) merespons secara sinkron tanpa _layout shift_.
3. **Success / Output State:**
   - Formulir menampilkan panel konfirmasi terkirim lengkap dengan ID referensi tiket asinkron (`KP-YYYY-XXXX`), estimasi balasan tertulis (1–2 hari kerja), dan tombol _Send Another Message_ sesuai _board_ `Card — Support Sent Confirmation` di Penpot.
   - Modal QRIS menampilkan kode QR resmi **KODE PANDAI** berukuran besar beserta keterangan verifikasi Midtrans Indonesia dan pembatasan domain `*.kodepandai.com` sesuai _board_ `Modal — Official QRIS KODE PANDAI` di Penpot.
4. **Error / Fallback State:**
   - Kegagalan validasi input, tantangan Turnstile, batas laju (_rate limit_), atau gangguan layanan email menampilkan pesan galat spesifik (`--kp-status-error`) **dengan tetap mempertahankan seluruh teks input mentah pengguna** (_Zero Data Loss_), disertai opsi penyalinan manual alamat `support@kodepandai.com`.
   - Rute URL tidak dikenal merender halaman statis `404` (`public/404.html`) sesuai _board_ `Utility — 404 Not Found (/404)` di Penpot.

## 3. Aturan Fungsional Deterministik

- **Rule 1 (Tagline & Bilingual i18n):** _Headline_ utama `<h1/>` wajib berbunyi **"Clever code. Easier days."** (dengan sorotan aksen hijau limau pada `days.`) dan dipertahankan dalam bahasa Inggris baik pada mode Bahasa Indonesia (`id`, default) maupun Bahasa Inggris (`en`). Seluruh teks UI lainnya mendukung pergantian bahasa ID/EN.
- **Rule 2 (Dual Theme Anti-FOUC):** Tema mengikuti preferensi sistem secara default, mendukung _override_ manual (`System` / `Light` / `Dark`) di `localStorage`, dan menyuntikkan skrip inline di `<head>` sebelum _first paint_ untuk mencegah kedipan layar putih (_FOUC_).
- **Rule 3 (Katalog Statis & Hub-and-Spoke SEO):** Daftar produk bersumber dari data statis `src/data/products.ts` dengan tautan langsung (`<a href="https://sanitax.kodepandai.com">`, tanpa `nofollow`) dan metadata JSON-LD `@graph` (`Organization`, `WebSite`, `ItemList`).
- **Rule 4 (Anti-Spam & Proteksi Email):** Alamat `support@kodepandai.com` tidak dicetak sebagai tautan `mailto:` mentah di HTML statis; formulir wajib memvalidasi _honeypot field_ (`company_website`) dan token verifikasi Cloudflare Turnstile di sisi server (`/api/contact`).
- **Rule 5 (Kebijakan Refund Final + 3 Pengecualian Teknis):** Halaman `/refund` wajib menyatakan bahwa pembelian produk digital aktivasi instan bersifat **final dan _non-refundable_**, kecuali untuk 3 kondisi terverifikasi: (a) pembayaran ganda (_double payment_), (b) kegagalan aktivasi sistem > 1×24 jam kerja setelah lunas, atau (c) cacat teknis kritis pada sistem.

## 4. Out of Scope (Anti-Features MVP)

- Dilarang menambahkan database eksternal (D1/Postgres), CMS, atau sistem autentikasi/login pengguna di situs induk `kodepandai.com`.
- Dilarang menambahkan pustaka animasi 3D/WebGL berat (`three`, `@react-three/fiber`, `ogl`), _carousel_ testimoni, _popup newsletter_, atau widget _live chat_ pihak ketiga.
- Dilarang menampilkan penawaran jasa agensi kustom, nomor telepon _sales_, atau tautan penjadwalan rapat.

## 5. Disclaimer & Batasan Hukum

- Seluruh utilitas di bawah `*.kodepandai.com` disediakan _"sebagaimana adanya"_ (_as is_) secara 100% _self-serve_ tanpa layanan konsultasi kustom.
- Kode Pandai tidak berafiliasi dengan instansi pemerintah mana pun (termasuk Direktorat Jenderal Pajak / DJP terkait SaniTax).
- Ketiga halaman legal payung (`/privacy`, `/terms`, `/refund`) tunduk pada Hukum Negara Republik Indonesia (termasuk UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi) serta ketentuan _payment gateway_ resmi (Midtrans Indonesia & Dodo Payments).
