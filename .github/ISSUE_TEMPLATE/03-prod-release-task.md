---

name: "Production Release Task"
about: "Checklist deployment, migrasi skema, keamanan, dan live smoke test (v1.0.0)"
title: "[PROD] "
labels: ["production", "release"]
---

### Checklist Deployment

- [ ] Migrasi database berhasil diterapkan
- [ ] HTTP security headers (CSP, `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`) & CORS ketat terverifikasi
- [ ] Deployment live ke infrastruktur produksi berhasil
- [ ] Uji coba transaksi pembayaran sandbox/live berhasil (lisensi terbit instan & email struk non-blocking terkirim)
- [ ] Disclaimer hukum / batasan layanan aktif
