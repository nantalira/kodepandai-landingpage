import type { ContentDictionary } from "./types";

export const idContent: ContentDictionary = {
	locale: "id",
	seo: {
		homeTitle: "Kode Pandai — Clever code. Easier days.",
		homeDescription:
			"Studio perangkat lunak independen dan lab produk digital (*.kodepandai.com). 100% self-serve, privasi-utama, dan merchant resmi QRIS KODE PANDAI.",
		privacyTitle: "Kebijakan Privasi | Kode Pandai",
		termsTitle: "Syarat & Ketentuan Layanan | Kode Pandai",
		refundTitle: "Kebijakan Pengembalian Dana | Kode Pandai",
	},
	nav: {
		products: "Produk",
		principles: "Prinsip",
		verification: "Verifikasi",
		legal: "Legal",
		github: "GitHub",
		copyEmail: "Salin Email Dukungan",
		copiedEmail: "Tersalin!",
		themeSystem: "Sistem",
		themeDark: "Gelap",
		themeLight: "Terang",
		menuOpen: "Buka menu",
		menuClose: "Tutup menu",
	},
	hero: {
		eyebrow: "Studio Perangkat Lunak Independen",
		titleLead: "Clever code.",
		titleAccent: "Easier days.",
		subtitle:
			"Studio perangkat lunak independen yang merancang utilitas web terfokus. 100% self-serve, tanpa jebakan langganan, dan dibangun untuk menyederhanakan kerja harian Anda.",
		primaryCta: "Jelajahi Produk",
		secondaryCta: "Baca Prinsip",
	},
	bento: {
		sanitaxBadge: "LIVE",
		sanitaxTagline:
			"Konverter & sanitasi XML/CSV Coretax DJP berbasis browser tanpa unggah data pajak.",
		sanitaxCta: "Buka SaniTax",
		sanitaxPreviewLabel: "PEMROSESAN LOKAL",
		sanitaxPreviewValue: "0 byte dikirim ke server",
		paymentsEyebrow: "TRUSTED PAYMENTS",
		paymentsTitle: "Merchant Resmi QRIS: KODE PANDAI",
		paymentsSubtitle: "Resmi & terverifikasi via Midtrans Indonesia untuk *.kodepandai.com.",
		paymentsTrigger: "Lihat QRIS Resmi",
		ossEyebrow: "OPEN SOURCE",
		ossTitle: "@kodepandai",
		ossSubtitle: "Utilitas terbuka dan standar rekayasa studio Kode Pandai.",
		ossCta: "Lihat Repositori",
	},
	principles: {
		eyebrow: "PRINSIP REKAYASA",
		heading: "Dibangun untuk ketenangan operasional.",
		items: [
			{
				index: "01",
				title: "Privasi Berdasarkan Arsitektur",
				description:
					"Pemrosesan data sensitif dijalankan secara lokal di browser. Data mentah Anda tidak pernah meninggalkan perangkat.",
			},
			{
				index: "02",
				title: "100% Self-Serve",
				description:
					"Tanpa panggilan sales, tanpa konsultasi agensi, dan tanpa langganan tersembunyi. Bayar sekali atau pakai langsung.",
			},
			{
				index: "03",
				title: "Ringan & Cepat",
				description:
					"Halaman statis pra-render dengan aset minimal agar waktu muat instan dan tahan gangguan jaringan.",
			},
			{
				index: "04",
				title: "Transparansi Merchant",
				description:
					"Seluruh transaksi ekosistem *.kodepandai.com bermuara pada identitas resmi KODE PANDAI.",
			},
		],
	},
	lab: {
		eyebrow: "KATALOG LAB",
		heading: "In the Lab",
		subtitle: "Eksperimen terfokus dan jalur rilis utilitas Kode Pandai berikutnya.",
		githubLink: "github.com/kodepandai",
		cards: [
			{
				badge: "BETA",
				status: "beta",
				title: "Lab 02 — Format Validator",
				domain: "lab.kodepandai.com",
				description:
					"Alat validasi skema dokumen terstruktur yang dirancang untuk tim operasional harian.",
				footer: "Akses Awal Segera",
			},
			{
				badge: "UPCOMING",
				status: "upcoming",
				title: "Lab 03 — Ops Utility",
				domain: "v.kodepandai.com",
				description:
					"Utilitas operasional ringan untuk tim kecil yang sedang disiapkan pada jalur rilis berikutnya.",
				footer: "Roadmap v1.1",
			},
		],
	},
	verification: {
		eyebrow: "TRUST ANCHOR",
		heading: "Verifikasi Merchant Resmi",
		description:
			"Pastikan setiap tagihan QRIS dan layanan yang Anda gunakan berasal dari domain resmi di bawah naungan Kode Pandai.",
		qrisButton: "Buka Modal QRIS KODE PANDAI",
		copyEmailButton: "Salin Email Dukungan",
		copiedLabel: "Tersalin ke clipboard",
		domainsTitle: "Jaringan Domain Resmi",
		domains: [
			{ domain: "kodepandai.com", note: "Portal Payung & Verifikasi" },
			{ domain: "sanitax.kodepandai.com", note: "Utilitas Coretax DJP (Order ID: STX-*)" },
			{ domain: "*.kodepandai.com", note: "Subdomain Produk Resmi Terverifikasi" },
		],
		notice:
			"Kode Pandai adalah studio perangkat lunak independen dan tidak berafiliasi dengan instansi pemerintah mana pun. Jangan pernah membagikan kode OTP.",
	},
	support: {
		eyebrow: "DUKUNGAN ASINKRON",
		heading: "Hubungi Tim Dukungan",
		subtitle:
			"Balasan tertulis dikirim melalui email resmi dalam 1–2 hari kerja. Sertakan Order ID jika menanyakan transaksi.",
		nameLabel: "Nama",
		namePlaceholder: "Nama lengkap Anda",
		emailLabel: "Email",
		emailPlaceholder: "nama@perusahaan.co.id",
		topicLabel: "Topik",
		topics: [
			{ value: "billing_verification", label: "Verifikasi Pembayaran / QRIS" },
			{ value: "sanitax_support", label: "Dukungan Produk SaniTax" },
			{ value: "privacy_request", label: "Permintaan Privasi Data (UU PDP)" },
			{ value: "security_other", label: "Keamanan & Lainnya" },
		],
		messageLabel: "Pesan & Order ID (Opsional)",
		messagePlaceholder: "Jelaskan kendala Anda dan sertakan Order ID (mis. STX-20261209-001)...",
		turnstileNotice: "Dilindungi Cloudflare Turnstile & validasi anti-spam.",
		submitIdle: "Kirim Pesan",
		submitBusy: "Mengirim...",
		errorValidation:
			"Periksa kembali isian Anda: nama min. 2 karakter, email valid, dan pesan min. 10 karakter.",
		errorFallback:
			"Pengiriman pesan sementara belum aktif atau mengalami gangguan. Input Anda tetap aman—silakan salin email dukungan secara manual.",
		successBadge: "TERKIRIM",
		successHeading: "Pesan Dukungan Diterima",
		successDescription:
			"Tiket asinkron Anda telah dicatat. Balasan tertulis akan dikirim ke alamat email Anda.",
		successRefLabel: "ID Referensi",
		successEtaLabel: "Estimasi Balasan",
		successEtaValue: "1–2 hari kerja",
		sendAnother: "Kirim Pesan Lain",
	},
	qrisModal: {
		title: "QRIS Resmi: KODE PANDAI",
		subtitle: "Verifikasi Identitas Merchant Payment Gateway",
		merchantName: "KODE PANDAI",
		acquirerLabel: "Terverifikasi melalui Midtrans Indonesia",
		scopeNote:
			"Hanya berlaku untuk pembayaran produk digital resmi pada domain *.kodepandai.com (mis. SaniTax dengan prefix Order ID STX-*).",
		closeLabel: "Tutup Modal",
	},
	footer: {
		tagline:
			"Studio perangkat lunak independen yang merancang utilitas web fokus dan privasi-utama.",
		location: "Indonesia · 100% Self-Serve",
		columns: [
			{
				heading: "Produk",
				links: [
					{ label: "SaniTax (LIVE)", href: "https://sanitax.kodepandai.com", external: true },
					{ label: "Katalog Produk", href: "/#produk" },
					{ label: "In the Lab", href: "/#lab" },
				],
			},
			{
				heading: "Studio",
				links: [
					{ label: "Prinsip Rekayasa", href: "/#prinsip" },
					{ label: "Verifikasi Merchant", href: "/#verifikasi" },
					{ label: "Dukungan Asinkron", href: "/#kontak" },
				],
			},
			{
				heading: "Legal Payung",
				links: [
					{ label: "Kebijakan Privasi", href: "/privacy" },
					{ label: "Syarat & Ketentuan", href: "/terms" },
					{ label: "Kebijakan Refund", href: "/refund" },
				],
			},
		],
		copyright: "© 2026 Kode Pandai. Seluruh hak cipta dilindungi.",
	},
	legal: {
		privacyHeading: "Kebijakan Privasi Payung",
		termsHeading: "Syarat & Ketentuan Layanan",
		refundHeading: "Kebijakan Pengembalian Dana",
		privacy: {
			routeBadge: "LEGAL · /privacy",
			backHome: "← Kembali ke kodepandai.com",
			heading: "Kebijakan Privasi Payung",
			subtitle:
				"Berlaku untuk kodepandai.com dan seluruh utilitas ekosistem *.kodepandai.com (mengacu pada UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi).",
			tocTitle: "Daftar Isi Halaman",
			sections: [
				{
					id: "zero-tracking",
					title: "1. Prinsip Minimisasi Data & Zero-Tracking",
					body: [
						"Portal kodepandai.com tidak memasang kuki pelacak iklan pihak ketiga maupun piksel pemasaran lintas situs.",
						"Preferensi tampilan (tema Sistem/Gelap/Terang dan bahasa ID/EN) disimpan secara lokal di browser Anda melalui localStorage.",
					],
				},
				{
					id: "local-processing",
					title: "2. Pemrosesan Lokal pada Sub-Produk",
					body: [
						"Utilitas seperti SaniTax (sanitax.kodepandai.com) memproses berkas XML/CSV langsung di sisi klien (browser) tanpa mengunggah isi dokumen mentah ke server Kode Pandai.",
					],
				},
				{
					id: "contact-data",
					title: "3. Data Formulir Dukungan Asinkron",
					body: [
						"Data yang Anda kirim melalui formulir dukungan (#kontak)—berupa nama, alamat email, topik, dan pesan—hanya digunakan untuk membalas pertanyaan atau verifikasi transaksi Anda.",
						"Situs induk kodepandai.com tidak menyimpan salinan pesan Anda dalam basis data permanen.",
					],
				},
				{
					id: "rights",
					title: "4. Hak Subjek Data (UU PDP)",
					body: [
						"Anda berhak meminta informasi, perbaikan, atau penghapusan korespondensi email dukungan dengan menghubungi kanal dukungan resmi kami dengan topik Permintaan Privasi Data.",
					],
				},
			],
		},
		terms: {
			routeBadge: "LEGAL · /terms",
			backHome: "← Kembali ke kodepandai.com",
			heading: "Syarat & Ketentuan Layanan",
			subtitle:
				"Ketentuan penggunaan portal dan seluruh utilitas perangkat lunak mandiri di bawah ekosistem *.kodepandai.com.",
			tocTitle: "Daftar Isi Halaman",
			sections: [
				{
					id: "self-serve",
					title: "1. Layanan 100% Self-Serve (As Is)",
					body: [
						"Seluruh utilitas digital Kode Pandai disediakan sebagaimana adanya (as is) secara 100% self-serve tanpa layanan agensi kustom, konsultasi tatap muka, atau jaminan SLA agensi.",
					],
				},
				{
					id: "merchant-identity",
					title: "2. Identitas Merchant & Pembayaran Resmi",
					body: [
						"Pembayaran resmi untuk ekosistem *.kodepandai.com diproses melalui Midtrans Indonesia dan/atau mitra payment gateway terdaftar dengan nama merchant KODE PANDAI.",
						"Setiap sub-produk menggunakan awalan Order ID terisolasi (misalnya STX-* untuk SaniTax).",
					],
				},
				{
					id: "disclaimer",
					title: "3. Penafian Afiliasi Pemerintah",
					body: [
						"Kode Pandai adalah studio perangkat lunak independen dan tidak berafiliasi dengan Direktorat Jenderal Pajak (DJP) maupun instansi pemerintah mana pun.",
						"Pengguna bertanggung jawab penuh atas pemeriksaan akhir dokumen sebelum dilaporkan ke sistem eksternal.",
					],
				},
				{
					id: "governing-law",
					title: "4. Hukum yang Berlaku",
					body: [
						"Syarat & Ketentuan ini diatur dan ditafsirkan berdasarkan Hukum Negara Republik Indonesia.",
					],
				},
			],
		},
		refund: {
			routeBadge: "LEGAL · /refund",
			backHome: "← Kembali ke kodepandai.com",
			heading: "Kebijakan Pengembalian Dana",
			subtitle:
				"Aturan pengembalian dana untuk produk digital aktivasi instan pada ekosistem *.kodepandai.com.",
			tocTitle: "Daftar Isi Halaman",
			calloutTitle: "Pembelian Bersifat Final (Non-Refundable)",
			calloutBody:
				"Karena seluruh produk digital Kode Pandai menyediakan akses/aktivasi instan setelah pembayaran terkonfirmasi, seluruh transaksi bersifat final dan non-refundable, kecuali untuk 3 pengecualian teknis terverifikasi berikut:",
			exceptions: [
				"Pembayaran ganda (double payment) untuk Order ID atau transaksi yang sama.",
				"Kegagalan aktivasi sistem melebihi 1×24 jam kerja setelah pembayaran dinyatakan lunas oleh payment gateway.",
				"Cacat teknis kritis pada sistem utama yang membuat utilitas tidak dapat dijalankan dan gagal diperbaiki oleh tim teknis.",
			],
			sections: [
				{
					id: "non-refundable",
					title: "1. Aturan Umum Final & Non-Refundable",
					body: [
						"Pengguna diharapkan membaca deskripsi fitur dan mencoba pratinjau yang tersedia sebelum menyelesaikan pembayaran. Kesalahan pemilihan paket atau perubahan pikiran setelah aktivasi tidak termasuk dalam cakupan pengembalian dana.",
					],
				},
				{
					id: "technical-exceptions",
					title: "2. Tiga Pengecualian Teknis Terverifikasi",
					body: [
						"Pengajuan pengembalian dana hanya diproses apabila memenuhi salah satu dari 3 kondisi terverifikasi: (a) pembayaran ganda, (b) kegagalan aktivasi > 1×24 jam kerja, atau (c) cacat teknis kritis yang tidak terselesaikan.",
					],
				},
				{
					id: "claim-process",
					title: "3. Prosedur Pengajuan & Verifikasi",
					body: [
						"Kirim permohonan melalui formulir dukungan (#kontak) dengan topik Verifikasi Pembayaran / QRIS dan sertakan Order ID (mis. STX-*) serta bukti pembayaran. Tim kami akan memverifikasi dalam 1–2 hari kerja.",
					],
				},
			],
		},
	},
};
