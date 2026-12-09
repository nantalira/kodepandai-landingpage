# AGENTS.md — High-Signal Agent Directives

## 1. Standard Commands

- **Format:** `make format` | **Check (Lint & Typecheck):** `make check` | **Test:** `make test` | **Build:** `make build` | **Dev:** `make run`

## 2. Boundaries & Autonomous Limits

- **Macro Lifecycle Awareness:** Proyek diatur melalui GitHub Milestones berstandar Semantic Versioning (`v1.0.0` untuk MVP Production Release, `v1.1.0` untuk Post-Production Gate 300 pengunjung, dan versi rilis berikutnya). Pedoman siklus hidup lengkap berada di `docs/big-ledger/02-lifecycle-playbook.md`. Dilarang melompati fase atau mengubah milestone secara sepihak.
- **Phase Isolation:** Fase `propose` HANYA memodifikasi berkas di `openspec/changes/`. Dilarang menyentuh kode aplikasi `src/` atau migrasi sebelum proposal tervalidasi. Fase `apply` mengeksekusi sub-tugas di `tasks.md`.
- **Clean Archive (Zero Repo Bloat):** Setelah koding selesai dan seluruh verifikasi lulus 100%, alur `/opsx-archive` menyinkronkan spesifikasi ke `openspec/specs/` lalu menghapus folder `openspec/changes/<nama-change>` secara permanen untuk menjaga repositori tetap ramping (Zero Repo Bloat).
- **Always:** Periksa spesifikasi di `openspec/specs/` sebelum mengubah kode. Jalankan `make format`, `make check`, `make test`, dan `make build` hingga lulus 100% sebelum menandai tugas selesai.
- **Stop & Report (User-Gated Completion):** Setelah koding selesai dan `make format`, `make check`, `make test`, serta `make build` lulus 100%, WAJIB BERHENTI dan melapor di chat. Tunggu instruksi pengguna sebelum melakukan pengarsipan (`opsx-archive`).
- **Never:** Dilarang keras melakukan `git push`, menginstal dependensi/paket baru tanpa izin, atau mengubah skema database secara diam-diam.

## 3. Architecture Invariants

- **Data Privacy & Boundary Invariant:** Patuhi batasan isolasi data yang ditentukan pada spesifikasi (`openspec/specs/`). Jika spesifikasi menetapkan pemrosesan lokal (client-side), dilarang keras menambahkan transmisi jaringan untuk data mentah pengguna. Jika proyek berbasis API/Edge, pastikan data transit terenkripsi dan bebas dari kebocoran logging data sensitif (Zero Sensitive Data Leak).
- **Zero Floating-Point Moneta:** Gunakan nilai integer terkecil murni untuk operasi nominal uang atau kuota (mencegah akumulasi pembulatan).
- **Anti-Dead-End (Zero Data Loss):** Tangani seluruh eror servis/AI dalam blok `catch` dengan state fallback deterministik yang mempertahankan input mentah pengguna. Dilarang menampilkan HTTP 500 mentah, membocorkan `err.message` internal ke klien, atau memicu layar putih. Wajib _Fail-Closed_ (`503`) jika secret/env kunci belum terkonfigurasi.
- **Anti-AI-Slop:** Dilarang menambah package tanpa izin; bersihkan seluruh `console.log`, mock string temporer, dan file coba-coba sebelum melapor.

## 4. Testing Standards (`make test`)

- **Concurrent Test Isolation:** Gunakan timestamp atau random suffix unik pada data mock unik (email, username, ID) untuk mencegah tabrakan konkurensi pada tes paralel.
- **Reliable Cleanup:** Gunakan konstruksi `try...finally` pada pembuatan data uji agar pembersihan terjamin meskipun asersi gagal di tengah jalan.
- **Resource Teardown:** Hentikan timer, worker, stream, dan koneksi pada hook `afterEach`/`afterAll` untuk mencegah open handle leak.
- **Beyond Happy Path (Non-Happy Path Coverage):**
  1. _Negative Cases:_ Uji input rusak/malformed, berkas terpotong (truncated payload), dan karakter ilegal.
  2. _Boundary Limits:_ Uji ukuran data pada batas (0-byte, tepat batas limit, dan melebihi limit 1-byte).
  3. _Fault Injection / Fallback:_ Uji simulasi kegagalan upstream (jaringan putus/timeout) yang membuktikan alur fallback aktif dan input mentah pengguna tidak hilang (Zero Data Loss).

## 5. Definition of Done (DoD) Checklist

- [ ] Implementasi mematuhi 100% kontrak di `openspec/specs/`.
- [ ] Batasan Data Privacy & Boundary Invariant terverifikasi (bebas kebocoran data mentah/sensitif).
- [ ] Formatting kode dan pemeriksaan lint/tipe lulus 100% via `make format` dan `make check`.
- [ ] Pengujian unit, kasus negatif, dan batas lulus 100% via `make test`.
- [ ] Verifikasi `make build` bebas eror produksi.
- [ ] Kode bersih dari `console.log`, sisa debugging, dan TODO liar.
- [ ] Berhenti dan lapor ringkasan di chat tanpa eksekusi otonom lebih lanjut.

## 6. UI & Design Directives (Khusus Proyek dengan Antarmuka Web / UI — via 21st.dev MCP)

- **Kondisional Lintas Jenis Produk:** Aturan pada bagian ini **hanya berlaku apabila proyek memiliki antarmuka pengguna web (Web UI)**. Untuk proyek _API-only_, _CLI_, atau _background worker/daemon_, Checkpoint 2 difokuskan pada pemenuhan kontrak endpoint/perintah dan dokumentasi integrasi.
- **UI Component Sourcing:** Jika membangun Web UI, manfaatkan MCP server `21st` (`21st_magic_component_builder` / `/ui`, `21st_magic_component_inspiration`, dan `21st_magic_component_refiner` / `/21`) pada Checkpoint 2 (Core UI) dan Checkpoint 3 (Commercial Gate) untuk mengiterasi komponen berkualitas tinggi sebelum menulis styling manual dari nol.
- **Taste & Anti-AI-Slop Constraints:** Prioritaskan antarmuka _clean utility SaaS_ dengan angka `tabular-nums`, hierarki jelas, dan kontras tajam. Dilarang memakai animasi gimmick berlebih atau menambah library eksternal tanpa izin.
- **Sanitasi Dependensi & Wajib 4-State:** Gunakan arsitektur komponen ringan dan modular (misal React + Tailwind CSS atau padanannya) tanpa dependensi styling berat tanpa izin. Setiap layar interaktif wajib membungkus 4 state lengkap (`Empty`, `Processing`, `Success`, dan `Error/Fallback` dengan _Zero Data Loss_) serta mematuhi batasan privasi data pada `openspec/specs/`.
