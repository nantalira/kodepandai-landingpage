# Spec: Production Release & Entity SEO (Checkpoint 4)

## Requirements

### Requirement: Brand Assets, OG Social Card & Route Meta Tags
Sistem MUST menyediakan aset statis `public/favicon.svg`, `public/apple-touch-icon.png`, `public/logo-mark.png`, dan `public/og-cover.png`, serta menyematkan link favicon, canonical URL, Open Graph (`og:*`), dan Twitter Card (`twitter:*`) pada `src/root.tsx` dan rute `/`, `/privacy`, `/terms`, `/refund`.

#### Scenario: Brand assets and OG metadata present
- **WHEN** `make test` dan `make build` dijalankan
- **THEN** seluruh berkas aset di `public/` terverifikasi ada dan valid, serta HTML hasil prerender memuat tag OG/Twitter/canonical.

### Requirement: Sitemap, Robots & Cloudflare Pages Workflow
Sistem MUST menyediakan `public/sitemap.xml` (memuat `/`, `/privacy`, `/terms`, `/refund`), `public/robots.txt`, serta `.github/workflows/deploy-production.yml` yang terkonfigurasi untuk deploy `build/client` ke Cloudflare Pages.

#### Scenario: Sitemap and robots configuration verified
- **WHEN** `test/checkpoint4.test.ts` dijalankan
- **THEN** `sitemap.xml` memuat ke-4 rute kanonis dan `robots.txt` mereferensikan `https://kodepandai.com/sitemap.xml`.
