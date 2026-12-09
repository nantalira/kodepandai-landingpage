# Micro-SaaS Template

**Ecosystem Standard: GitHub-Centered, Single Source of Truth, Tech-Stack Agnostic & Vibecoding Ready**

Repositori template standar untuk membangun, memvalidasi, dan merilis produk micro-SaaS secara cepat oleh _solo builder_ dengan tata kelola **Big Ledger (2 GitHub Milestones)**, spesifikasi **OpenSpec (`.agents/` & `openspec/`)**, antarmuka **Agnostic `Makefile`**, serta **CI/CD Two-Tier Gatekeeper**.

---

## Struktur Direktori Utama

| Path                             | Fungsi                                                                                                                                                                                     |
| :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/big-ledger/`               | Aturan portofolio: 4 saringan ide (`01-solo-gate-criteria.md`), DoD 4 fase & 2 milestone (`02-lifecycle-playbook.md`), dan protokol evaluasi 300 pengunjung (`03-evaluation-gate-300.md`). |
| `openspec/specs/`                | _Single Source of Truth_ spesifikasi sistem aktif yang terbagi menjadi 4 kontrak baku (`01-prd.md`, `02-architecture.md`, `03-data-contracts.md`, `04-checkpoint-roadmap.md`).             |
| `openspec/changes/`              | Ruang proposal dan dekomposisi tugas mikro sebelum kode diimplementasikan (dihapus otomatis saat `/opsx-archive` via _Clean Archive_).                                                     |
| `.agents/`                       | Definisi _skills_ dan alur kerja OpenSpec (`/opsx-propose`, `/opsx-apply`, `/opsx-archive`, dll.) untuk IDE agen AI.                                                                       |
| `AGENTS.md`                      | Direktif perilaku agen AI, batasan fase, _architecture invariants_, standar pengujian, dan panduan komponen UI kondisional (`21st.dev` MCP).                                               |
| `test/fixtures/`                 | Sampel data mentah / berkas kotor (_synthetic dirty fixtures_) untuk pengujian deterministik.                                                                                              |
| `.github/workflows/`             | Pipeline otomatis: `dev-fast-check.yml` (`development` + Rclone Drive), `pr-gatekeeper.yml` (audit LLM sebelum merge ke `production`), dan `deploy-production.yml`.                        |
| `.github/prompts/pr-reviewer.md` | Aturan _Deterministic Production Gatekeeper_ berbasis _Asymmetric Context_ dan 5 invarian tertutup.                                                                                        |

---

## Panduan Memulai Proyek Baru dari Template (End-to-End Setup)

### 1. Buat Repositori Baru di GitHub

1. Buka halaman utama **`micro-saas-template`** di GitHub, lalu klik **Use this template** -> **Create a new repository**.
2. Masukkan nama repositori proyek baru (misalnya `nama-produk`) dan pilih visibilitas **Private**.
3. **Wajib centang opsi `Include all branches`** agar cabang **`development`** (cabang default kerja) dan **`production`** (cabang rilis) otomatis terbentuk.
4. Klik **Create repository**.
   > _Catatan: Setelah repo terbuat, abaikan banner kuning `production had recent pushes...` dari GitHub. Kedua cabang berangkat dari commit awal yang identik dan banner akan hilang otomatis._

---

### 2. Konfigurasi GitHub Actions & Secrets (Per Proyek)

Karena GitHub tidak menyalin pengaturan keamanan dari repositori template, lakukan konfigurasi berikut pada repositori proyek baru Anda:

1. **Aktifkan Izin Auto-Approve Pull Request:**
   - Buka **Settings > Actions > General**.
   - Pada bagian **Workflow permissions**, pilih **Read and write permissions**.
   - Centang **Allow GitHub Actions to create and approve pull requests**, lalu klik **Save**.
2. **Daftarkan Repository Secrets:**
   - Buka **Settings > Secrets and variables > Actions** -> **New repository secret**.
   - Tambahkan **`SUMOPOD_API_KEY`** (wajib untuk audit PR di `pr-gatekeeper.yml`).
   - _(Opsional)_ Tambahkan **`SUMOPOD_MODEL`** jika ingin mengganti model default (`claude-haiku-5-5`).
   - _(Menyusul saat rilis)_ Tambahkan token deployment hosting pilihan Anda (misalnya **`CLOUDFLARE_API_TOKEN`**) ketika masuk fase rilis `v1.0.0`.
   - _(Opsional — Sinkronisasi Konteks AI ke Google Drive)_ Tambahkan **`RCLONE_CONFIG`** jika ingin setiap _push_ ke `development` otomatis menyinkronkan peta repositori (`00-repo-map.md`) dan potongan kode adaptif (`01-specs-config.md`, `02-source-code*.md`, `03-tests-fixtures.md`) ke folder Google Drive `Micro-SaaS-Context/<nama-repo>`.
     - **Cara mendapatkan isi `RCLONE_CONFIG` (sekali saja di lokal, 100% gratis tanpa billing):**
       1. **Buat OAuth Client ID Pribadi di Google Cloud Console (wajib karena *shared client_id* Rclone dinonaktifkan mulai 2026):**
          - Buka [Google Cloud Console](https://console.cloud.google.com/) dan buat proyek baru (misalnya `rclone-personal-sync`, tanpa perlu kartu kredit/billing).
          - Buka **APIs & Services > Library**, cari **Google Drive API**, lalu klik **Enable**.
          - Buka **Google Auth platform** (atau **APIs & Services > OAuth consent screen**):
            - Pada tab **Branding**, isi nama aplikasi (misal `Rclone Sync`) dan email Anda, lalu klik **Save**.
            - Pada tab **Audience**, pilih tipe **External**, lalu klik tombol **Publish App** -> **Confirm** _(mengubah status dari "Testing" ke "In production" tanpa perlu submit verifikasi Google — langkah ini mencegah `Error 403: access_denied` sekaligus membuat refresh token permanen agar tidak kedaluwarsa tiap 7 hari)_.
          - Buka tab **Clients** (atau **APIs & Services > Credentials**) -> **+ Create Client / OAuth client ID** -> pilih tipe **Desktop app** -> klik **Create**, lalu simpan **Client ID** dan **Client Secret**.
       2. **Instal & Konfigurasi Rclone Lokal:**
          - Instal Rclone (Windows: `winget install Rclone.Rclone`, macOS: `brew install rclone`, Linux: `sudo apt install rclone`).
          - Jalankan `rclone config` di terminal -> pilih `n` (_New remote_) -> ketik nama remote persis **`gdrive`** -> pilih tipe **`drive`** (_Google Drive_) -> masukkan **`client_id`** dan **`client_secret`** pribadi dari langkah 1 -> pilih scope **`1`** (_Full access_) -> biarkan `service_account_file` kosong -> pilih `n` untuk _Edit advanced config_ -> pilih `y` untuk _Use web browser to automatically authenticate_.
          - _(Jika remote `gdrive` sudah pernah dibuat sebelumnya dan ingin memperbarui token/kredensial, gunakan `rclone config` -> `e` untuk mengedit `client_id`/`client_secret`, lalu jalankan `rclone config reconnect gdrive:` — pastikan memakai tanda titik dua `:` di belakang `gdrive`)._
          - Di browser, login akun Google Drive Anda; jika muncul peringatan _"Google hasn't verified this app"_, klik **Advanced** -> **Go to Rclone Sync (unsafe)** -> **Allow / Continue**.
          - Kembali ke terminal: pilih `n` untuk _Shared Drive_, `y` untuk _Keep this "gdrive" remote_, lalu `q` untuk keluar.
       3. **Salin Isi `rclone.conf` ke GitHub Secret:**
          - **Windows PowerShell:** `Get-Content (rclone config file | Select-Object -Last 1) -Raw | Set-Clipboard` _(otomatis tersalin ke clipboard)_
          - **macOS / Linux:** `cat "$(rclone config file | tail -n 1)"`
          - Tempelkan (_paste_) seluruh teks tersebut (termasuk header `[gdrive]`, `client_id`, `client_secret`, dan `token = {...}`) ke kolom **Secret** pada GitHub Secret bernama **`RCLONE_CONFIG`**.
3. _(Opsional)_ **Branch Ruleset pada `production`:**
   - Buat ruleset pada target **`production`** dengan mengaktifkan _Require a pull request before merging_ (`Required approvals: 0`) dan _Require status checks to pass_ (`verify-and-audit`) jika ingin mengunci tombol _Merge_ secara fisik hingga audit AI lulus.

---

### 3. Clone & Inisialisasi 2 GitHub Milestones

Clone repositori ke lokal (otomatis mendarat di cabang **`development`**), lalu cetak 2 milestone awal (`v1.0.0` dan `v1.1.0`) menggunakan GitHub CLI (`gh`):

**Windows PowerShell:**

```powershell
git clone git@github.com:<username>/<nama-repo>.git
cd <nama-repo>

# Pastikan gh CLI sudah terautentikasi (jalankan `gh auth login` jika belum)
gh api repos/{owner}/{repo}/milestones -f title="v1.0.0" -f description="MVP Production Release: Spesifikasi OpenSpec terkunci, core & 4-state UI teruji 100%, deployment live, & webhook pembayaran tervalidasi." --silent
gh api repos/{owner}/{repo}/milestones -f title="v1.1.0" -f description="Post-Production Gate: pSEO terindeks & eksekusi evaluasi biner pada ambang batas 300 targeted visitors." --silent

# Verifikasi milestone berhasil dibuat
gh api repos/{owner}/{repo}/milestones --jq '.[].title'
```

**Linux / macOS / Git Bash:**

```bash
git clone git@github.com:<username>/<nama-repo>.git
cd <nama-repo>
bash setup-milestones.sh
```

---

### 4. Inisialisasi Tech Stack & Lockfile (Agar Terdeteksi `Makefile`)

`Makefile` di _root_ otomatis mendeteksi bahasa/runtime berdasarkan file _manifest_ (`bun.lock`, `package.json`, `pnpm-lock.yaml`, `go.mod`, `Cargo.toml`, atau `pyproject.toml`). Pastikan target/skrip **`format`**, **`check`**, **`test`**, dan **`build`** sudah terdaftar sebelum push pertama agar CI `dev-fast-check.yml` langsung lulus:

- **Contoh Stack Bun / TypeScript:**

  ```bash
  bun init
  bun add -d @biomejs/biome vitest
  bun install   # Membentuk bun.lock agar Makefile mendeteksi STACK=bun
  ```

  Tambahkan skrip standar di `package.json`:

  ```json
  "scripts": {
    "dev": "vite",
    "format": "biome format --write",
    "check": "biome check --write && tsc --noEmit",
    "test": "bun run --bun vitest run",
    "build": "bun build ./index.ts --outdir ./dist && vite build"
  }
  ```

  Lalu verifikasi dengan `make setup && make check`.
- **Contoh Stack Go / Rust / Python / Node:**
  - Go: `go mod init github.com/<username>/<nama-repo>` -> `make setup`
  - Rust: `cargo init` -> `make setup`
  - Python: buat `requirements.txt` -> `make setup`
  - Node/pnpm: `pnpm init && pnpm install` -> `make setup`

**Perintah Standar `Makefile` (Lokal & CI):**

```bash
make setup   # Menginstal dependensi sesuai stack terdeteksi
make format  # Memformat kode sumber sesuai standar formatter stack
make check   # Menjalankan linter dan pemeriksaan tipe statis (typecheck)
make test    # Menjalankan seluruh unit & integration test
make build   # Menjalankan build & typecheck produksi
make run     # Menjalankan server development lokal
make clean   # Membersihkan artefak build & cache
```
_(Untuk menimpa deteksi otomatis secara manual, gunakan `make test STACK=bun` atau `make build STACK=go`)._

---

### 5. Handoff Spesifikasi Pre-Development (`openspec/` & `test/fixtures/`)

Sebelum membuka IDE agen AI, pindahkan seluruh kontrak dari dokumen **Master System Blueprint** ke dalam 4 kerangka spesifikasi baku di repositori agar menjadi _Single Source of Truth_:

1. **Lengkapi 4 Spesifikasi Baku di `openspec/specs/`:**
   - `openspec/specs/01-prd.md` — Persona ICP, _4-State Definition_, aturan fungsional deterministik, _Out of Scope_, dan _Disclaimer_.
   - `openspec/specs/02-architecture.md` — _Tech stack_, batasan isolasi data/privasi, _HTTP security headers_, dan CORS ketat.
   - `openspec/specs/03-data-contracts.md` — Skema database (nominal uang/kuota wajib integer murni), kontrak endpoint API, _idempotency guard_ webhook pembayaran, dan mekanisme lisensi/recovery.
   - `openspec/specs/04-checkpoint-roadmap.md` — Urutan implementasi bertahap dari `Checkpoint 1` hingga `Checkpoint 4`.
2. **Selaraskan `openspec/config.yaml`:**
   - Isi bagian `context:` di `openspec/config.yaml` dengan ringkasan produk, _tech stack_ terpilih, serta invarian arsitektur utama agar setiap proposal OpenSpec konsisten.
3. **Isi Minimal 5 _Dirty Fixtures_ di `test/fixtures/`:**
   - Masukkan minimal 5 berkas sampel data kotor, kasus batas (_boundary_), atau _malformed payload_ di `test/fixtures/` untuk pengujian deterministik via `make test`.
4. **Push Fondasi `v1.0.0` ke Cabang `development`:**

   ```bash
   git add .
   git commit -m "chore(spec): lock v1.0.0 OpenSpec blueprint and dirty fixtures"
   git push origin development
   ```

---

## Siklus Eksekusi 4 Fase (2 Milestone + OpenSpec Clean Archive)

Seluruh pekerjaan kode dilakukan di cabang **`development`**. Jangan pernah melakukan `git push` langsung ke cabang **`production`**.

1. **Fase 1 (Pre-Development) & Fase 2 (Development via OpenSpec) — Milestone `v1.0.0`:**
   - Kunci keempat spesifikasi di `openspec/specs/` (`01-prd.md` s/d `04-checkpoint-roadmap.md`) dan sediakan >= 5 sampel kotor di `test/fixtures/`.
   - **Aturan Praktis Eksekusi:** Perubahan fitur baru, skema database, kontrak API, atau aturan bisnis wajib melewati alur `/opsx-propose` -> `/opsx-apply` -> `/opsx-archive`. Perbaikan typo, gaya CSS minor, atau hotfix 1 file tanpa perubahan spesifikasi dapat langsung di-push ke `development` tanpa OpenSpec.
   - **Clean Archive (Zero Repo Bloat):** Setelah `/opsx-archive` menyinkronkan delta ke `openspec/specs/`, folder `openspec/changes/<nama-change>` dihapus permanen agar repositori tetap ramping.
   - Buka proyek di IDE agen AI (misal Antigravity IDE) pada cabang **`development`** dan kirimkan _prompt handoff_ berikut:
     > _"Baca `AGENTS.md`, `docs/big-ledger/02-lifecycle-playbook.md`, seluruh spesifikasi aktif di `openspec/specs/` (`01-prd.md` s/d `04-checkpoint-roadmap.md`), serta sampel berkas di `test/fixtures/`. Kita masuk ke Milestone `v1.0.0`. Jalankan `/opsx-propose` untuk Checkpoint 1 dan pecah menjadi proposal beserta daftar sub-tugas mikro (`tasks.md`) di `openspec/changes/`. Jangan sentuh kode `src/` sebelum proposal dan `tasks.md` saya setujui."_
   - Setelah proposal disetujui, jalankan **`/opsx-apply`** untuk mengeksekusi kode (memanfaatkan MCP `21st.dev` jika proyek memiliki antarmuka Web UI) dan pengujian hingga `make format`, `make check`, `make test`, dan `make build` lulus 100%.
   - Verifikasi hasil kerja agen sebelum menjalankan **`/opsx-archive`** untuk menyinkronkan pembaruan ke `openspec/specs/` dan menghapus folder change.
2. **Fase 3 — Penutupan Milestone `v1.0.0` (Production Release):**
   - Buka **Pull Request** dari cabang **`development`** ke **`production`**.
   - Workflow `pr-gatekeeper.yml` akan menjalankan `make check`, `make test`, `make build`, dan audit Sumopod AI terhadap `openspec/specs/` serta 5 invarian tertutup di `.github/prompts/pr-reviewer.md`.
   - Setelah status **`verify-and-audit`** hijau (`APPROVE`), lakukan **Merge** ke `production` untuk memicu `deploy-production.yml`, lalu tutup Milestone `v1.0.0`.
3. **Fase 4 — Milestone `v1.1.0` & Siklus Pasca-Rilis:**
   - Evaluasi metrik saat mencapai **300 pengunjung bertarget** mengacu pada `docs/big-ledger/03-evaluation-gate-300.md`:
     - **SCALE:** Konversi >= 2.0% dan _Gross Margin_ >= 70% (buka Milestone `v1.2.0`).
     - **PIVOT:** Aktivitas penggunaan tinggi namun konversi < 1.0% (ubah skema harga/penawaran).
     - **KILL / FREEZE:** Pengunjung < 50 dalam 30 hari atau 0 konversi (hentikan routing berbayar agar biaya Rp0 dan arsipkan).
   - Untuk hotfix pasca-rilis (`v1.0.1`) atau fitur baru (`v1.2.0`), cukup buat Milestone baru via `gh api repos/{owner}/{repo}/milestones`.
