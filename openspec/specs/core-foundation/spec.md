# Spec: Core Foundation (Checkpoint 1)

## Requirements

### Requirement: Static Routing & Security Headers
Sistem MUST menyediakan konfigurasi React Router v7 Framework Mode (`ssr: false`) dengan *prerendering* statis untuk rute `/`, `/privacy`, `/terms`, dan `/refund`, berkas `public/404.html` untuk rute tidak dikenal, serta `public/_headers` dengan kebijakan keamanan (`Content-Security-Policy`, `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Permissions-Policy`).

#### Scenario: Prerendered routes and security headers exist
- **WHEN** `make build` dijalankan
- **THEN** berkas HTML statis untuk `/`, `/privacy`, `/terms`, `/refund`, dan `404.html` tersedia di output build beserta `_headers`.

### Requirement: Design Tokens, Self-Hosted Fonts & Anti-FOUC
Sistem MUST memuat font variabel lokal (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), mendefinisikan token warna `Dark Precision` dan `Swiss-Grid Light` sesuai referensi Penpot, serta menyuntikkan skrip inline anti-FOUC di `<head>`.

#### Scenario: Theme preference applied before first paint
- **WHEN** pengguna memuat halaman dengan preferensi tema `dark`, `light`, atau `system`
- **THEN** kelas tema yang sesuai diterapkan pada elemen `<html>` sebelum *first paint* tanpa FOUC.

### Requirement: Bilingual i18n & Static Product Catalog
Sistem MUST menyediakan kamus `src/content/id.ts` (default) dan `src/content/en.ts` dengan tipe identik, mempertahankan *headline* `"Clever code. Easier days."` dalam bahasa Inggris di kedua locale, serta menyediakan `src/data/products.ts` dan generator JSON-LD `@graph`.

#### Scenario: Product catalog and JSON-LD schema validation
- **WHEN** `make test` dijalankan
- **THEN** pengujian unit memverifikasi kelengkapan data produk, skema JSON-LD `@graph`, dan aturan `public/_headers` lulus 100%.
