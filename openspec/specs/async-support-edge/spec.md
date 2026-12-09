# Spec: Asynchronous Support Edge (Checkpoint 3)

## Requirements

### Requirement: Strict Contact Edge Function & Fail-Closed Security
Endpoint `POST /api/contact` MUST membatasi CORS ke `https://kodepandai.com` (dan `http://localhost:5173` lokal), menolak metode selain `POST`/`OPTIONS` dengan `405`, menerapkan *Fail-Closed* (`503`) jika secret env kosong, menolak payload > `16384` byte dengan `413`, memvalidasi skema & *honeypot* `company_website`, memverifikasi token Cloudflare Turnstile (`403`), dan mengirim email tanpa membocorkan `err.message` internal (`502`).

#### Scenario: Fail-Closed when secrets are missing
- **WHEN** `TURNSTILE_SECRET_KEY` atau `RESEND_API_KEY` tidak terkonfigurasi
- **THEN** endpoint mengembalikan HTTP `503` `{ "ok": false, "error": "SERVICE_UNAVAILABLE" }`.

#### Scenario: Honeypot bot submission returns silent 200 OK
- **WHEN** payload memiliki `company_website` tidak kosong
- **THEN** endpoint mengembalikan HTTP `200` palsu tanpa memanggil Turnstile atau layanan email.

### Requirement: Boundary & Fault-Injection Coverage
Pengujian `make test` MUST mencakup `test/fixtures/contract-payload.json`, batas 0-byte/malformed JSON (`400`), batas pesan tepat `2000` karakter (`200`) vs `2001` karakter (`400`), batas payload > `16384` byte (`413`), dan *fault injection* kegagalan upstream (`502`).

#### Scenario: Negative, boundary, and fault-injection tests pass
- **WHEN** `bun run test` dijalankan
- **THEN** seluruh pengujian kontrak pada `test/checkpoint3.test.ts` lulus 100%.
