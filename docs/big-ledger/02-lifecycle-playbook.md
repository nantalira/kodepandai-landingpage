# Panduan Siklus 4 Fase & Definition of Done (DoD) 2 Milestone

### 1. Fase Pre-Development (Persiapan Kontrak — Milestone `v1.0.0`)

- **Fokus:** Validasi regulasi, mitigasi risiko hukum, dan penguncian kontrak data.
- **DoD:**
  1. Dokumen Master Blueprint di `openspec/specs/` berstatus "Ready for Dev".
  2. Minimal 5 skenario berkas kotor (_synthetic dirty fixtures_) dan skema resmi tersedia di `test/fixtures/`.
  3. Model harga dan batasan teknis (misal: batas upload 15MB/25MB) terkunci.

### 2. Fase Development (Eksekusi OpenSpec — Milestone `v1.0.0`)

- **Fokus:** Eksekusi kode via OpenSpec di Antigravity, pengujian unit, dan integrasi UI (`21st.dev` MCP).
- **DoD:**
  1. 100% unit test lulus via `make test` terhadap seluruh fixtures (< 1.500 ms).
  2. UI 4-State berjalan stabil tanpa memicu tab crash pada RAM 4 GB.

### 3. Fase Production Release (Penutupan Milestone `v1.0.0`)

- **Fokus:** Deployment live, migrasi database edge, keamanan HTTP/CORS, dan verifikasi pembayaran.
- **DoD:**
  1. Aplikasi live di custom domain dengan sertifikat SSL aktif, security headers (`public/_headers`), dan klausul _Legal Disclaimer_ non-afiliasi terpasang.
  2. Transaksi uji coba (sandbox/live nominal kecil) berhasil: QRIS terbit -> webhook terverifikasi instan dengan idempotency guard -> lisensi terbit otomatis.
  3. Unduhan berkas bersih bernama standar (misal: `[File]_CLEAN.ext`).

### 4. Fase Post-Production (Milestone `v1.1.0`)

- **Fokus:** Evaluasi pasar pasca-rilis berbasis ambang batas kuantitatif.
- **DoD:**
  1. Halaman web terindeks di mesin pencari untuk kueri masalah spesifik.
  2. Sistem operasional berjalan pasif (0 tiket komplain manual).
  3. Keputusan biner tereksekusi pada 300 pengunjung bertarget:
     - **Scale:** Konversi bayar >= 2.0% dan margin >= 70% (buka Milestone `v1.2.0`).
     - **Pivot:** Rasio proses tinggi namun konversi bayar < 1.0% (ubah format penawaran).
     - **Kill / Freeze:** Nol traksi (biarkan pasif dengan biaya server Rp0, alihkan waktu ke proyek berikutnya).
