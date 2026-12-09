# 04 — Checkpoint Implementation Roadmap: Kode Pandai (kodepandai.com)

## Checkpoint 1: Core Architecture, Design Tokens & Static Routing Foundation

- [ ] Inisialisasi proyek Bun + React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router v7 Framework Mode (`ssr: false` prerendering untuk `/`, `/privacy`, `/terms`, `/refund`, dan `public/404.html`).
- [ ] Konfigurasi _self-hosted variable fonts_ (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), token warna WCAG 2.1 AA (`Dark Precision` & `Swiss-Grid Light`), skrip inline anti-FOUC, dan kamus i18n (`src/content/id.ts` & `src/content/en.ts`).
- [ ] Pengujian unit awal untuk katalog produk (`src/data/products.ts`), skema SEO JSON-LD, dan konfigurasi `public/_headers` lulus 100% via `make test`.

## Checkpoint 2: Interface Layer (Web UI 4-State) via Penpot Design & 21st.dev MCP

- [ ] Tinjau tata letak, jarak, tipografi, dan token warna dari kanvas **Penpot** (via Penpot MCP `export_shape` / inspeksi struktur _board_ pada halaman utama Desktop Dark/Light, `Legal & Utility Pages`, serta `Mobile, Modals & Brand Assets`, atau cadangan PNG di `docs/design/`) sebagai acuan visual utama.
- [ ] Rakit dan iterasi komponen antarmuka menggunakan `21st.dev` MCP (`/ui` & `/21`) mengikuti struktur _board_ Penpot:
  - `Header 3` (Sticky Navbar + Theme Toggle System/Light/Dark + Language Toggle ID/EN + Mobile Drawer `390px`).
  - `Hero Minimalism` + `Vignette/Flickering Grid Background` + Eyebrow Pill + H1 `"Clever code. Easier days."`.
  - `Bento Monochrome` + `Spotlight Card` (SaniTax `LIVE` _featured span_ dengan _Border Beam_, kartu QRIS `KODE PANDAI` + Lightbox Modal, kartu Open Source `@kodepandai`, dan slot _Beta/Upcoming_).
  - `Grid Feature Cards` (4 Pilar Prinsip Rekayasa) & `System Notice` (Panel Verifikasi Resmi Merchant QRIS).
- [ ] Implementasi penuh 3 halaman legal payung (`/privacy`, `/terms`, `/refund` dengan sorotan aturan _non-refundable_ + 3 pengecualian teknis) serta halaman `404`.
- [ ] Verifikasi responsivitas desktop (`1440px`) dan mobile (`390px`) sesuai proporsi kanvas Penpot serta audit kontras WCAG 2.1 AA.

## Checkpoint 3: Asynchronous Support Edge Function & Security Verification

- [ ] Implementasi endpoint `functions/api/contact.ts` dengan validasi skema ketat, _honeypot check_, verifikasi Cloudflare Turnstile, CORS terbatas ke `https://kodepandai.com`, dan mode _Fail-Closed_ (`503`).
- [ ] Integrasi 4-State pada formulir `#kontak` (`Ready`, `Submitting`, `Sent Confirmation + Reference ID`, `Error Fallback` dengan _Zero Data Loss_) serta tombol salin cepat `support@kodepandai.com` sesuai _board_ `Card — Support Sent Confirmation` di Penpot.
- [ ] Pengujian kasus negatif, batas panjang karakter (0-byte, tepat batas 2000 karakter, 2001 karakter, payload > 16 KB), dan _fault injection_ menggunakan `test/fixtures/contact-payloads.json` lulus 100% via `make test`.

## Checkpoint 4: Production Release & Entity SEO Readiness (`v1.0.0`)

- [ ] Ekspor aset statis dari lembar `Brand Icons` & `OG Social Card` Penpot ke `public/logo-mark.png` (`512×512`), `public/og-cover.png` (`1200×630`), `favicon.svg`, `apple-touch-icon.png`, serta `sitemap.xml` dan `robots.txt`.
- [ ] Lolos `make format`, `make check`, `make test`, `make build`, dan audit PR Gatekeeper (`development` -> `production`).
- [ ] Deploy produksi ke Cloudflare Pages (`https://kodepandai.com`), verifikasi skor Lighthouse ≥ 99, daftarkan ke Google Search Console (`sc-domain:kodepandai.com`), dan tutup Milestone `v1.0.0`.
