# Spec: Interface Layer (Checkpoint 2)

## Requirements

### Requirement: Dual-Theme Navigation, Locale Toggle & Footer Chrome
Sistem MUST menyediakan `Navbar` lengket (`64px`) dengan pengalih tema (`System` / `Light` / `Dark`), pengalih bahasa (`ID` / `EN`), tombol salin email dukungan yang merakit `support@kodepandai.com` di sisi klien tanpa `mailto:` mentah di HTML statis, serta *Mobile Drawer* untuk viewport `390px` dan `Footer` 4 kolom.

#### Scenario: Theme and locale switching without memory leaks
- **WHEN** pengguna mengganti tema (`System`, `Light`, `Dark`) atau bahasa (`ID`, `EN`)
- **THEN** tampilan diperbarui secara sinkron, preferensi tema tersimpan di `localStorage`, dan seluruh *event listener* maupun *timer* dibersihkan saat komponen *unmount*.

### Requirement: Landing Page Sections & Interactive QRIS Modal
Sistem MUST merender bagian `Hero` (dengan `<h1>Clever code. Easier days.</h1>` tetap berbahasa Inggris di kedua locale), `Hero Bento Grid` (SaniTax `LIVE` featured span, kartu `KODE PANDAI` pemicu Modal QRIS, kartu Open Source `@kodepandai`), `Studio Principles` (4 pilar), `In the Lab`, dan `Verification & Support` (beserta `Card — Support Sent Confirmation` dan `Error Fallback` 4-state).

#### Scenario: QRIS Lightbox Modal interaction
- **WHEN** pengguna menekan pemicu verifikasi QRIS pada kartu Trusted Payments atau panel Merchant Verification
- **THEN** `Modal — Official QRIS KODE PANDAI` terbuka dengan `aria-modal="true"` dan dapat ditutup melalui tombol tutup, klik *backdrop*, atau tombol `Escape`.

### Requirement: Umbrella Legal Pages & Static 404
Sistem MUST merender konten lengkap `/privacy`, `/terms`, dan `/refund` (dengan *On This Page TOC* dan *Policy Callout Box* pada `/refund` yang memuat aturan *Final & Non-Refundable* serta 3 pengecualian teknis) dalam bahasa Indonesia dan Inggris, serta menyediakan halaman `404` yang selaras dengan desain Penpot.

#### Scenario: Refund policy displays non-refundable rule and 3 exceptions
- **WHEN** pengguna mengakses `/refund` pada mode `id` maupun `en`
- **THEN** halaman menampilkan aturan pembelian digital bersifat final (*non-refundable*) beserta 3 pengecualian teknis terverifikasi (*double payment*, kegagalan aktivasi > 1×24 jam kerja, dan cacat teknis kritis).
