# Protokol Evaluasi Gerbang 300 Pengunjung (The 300 Gate)

Begitu produk menerima akumulasi 300 pengunjung bertarget (dilihat dari Cloudflare Analytics):

| Kondisi Metrik                                 | Status Keputusan  | Tindakan Operasional                                                                        |
| :--------------------------------------------- | :---------------- | :------------------------------------------------------------------------------------------ |
| **Konversi >= 2.0% & Gross Margin >= 70%**     | **SCALE**         | Buka Milestone `v1.2.0`, tambah variasi modul, pertahankan arsitektur edge.                 |
| **Upload/Proses Tinggi, Konversi < 1.0%**      | **PIVOT**         | Ubah penawaran harga (misal: sistem batch pass, pay-per-clean, atau batasan kuota).         |
| **Pengunjung < 50 dalam 30 hari / 0 Konversi** | **KILL / FREEZE** | Hapus routing Cloudflare Worker/Pages agar biaya tetap Rp0. Arsipkan repo tanpa penyesalan. |
