import type { ContentDictionary } from "./types";

export const enContent: ContentDictionary = {
	locale: "en",
	seo: {
		homeTitle: "Kode Pandai — Clever code. Easier days.",
		homeDescription:
			"Independent software studio & digital product lab (*.kodepandai.com). 100% self-serve, privacy-first, and official QRIS Merchant KODE PANDAI.",
		privacyTitle: "Privacy Policy | Kode Pandai",
		termsTitle: "Terms of Service | Kode Pandai",
		refundTitle: "Refund Policy | Kode Pandai",
	},
	nav: {
		products: "Products",
		principles: "Principles",
		verification: "Verification",
		legal: "Legal",
		github: "GitHub",
		copyEmail: "Copy Support Email",
		copiedEmail: "Copied!",
		themeSystem: "System",
		themeDark: "Dark",
		themeLight: "Light",
		menuOpen: "Open menu",
		menuClose: "Close menu",
	},
	hero: {
		eyebrow: "Independent Software Studio",
		titleLead: "Clever code.",
		titleAccent: "Easier days.",
		subtitle:
			"An independent software studio crafting focused web utilities. 100% self-serve, zero subscription traps, built to simplify your everyday work.",
		primaryCta: "Explore Products",
		secondaryCta: "Read Principles",
	},
	bento: {
		sanitaxBadge: "LIVE",
		sanitaxTagline:
			"Browser-based Coretax XML/CSV sanitization and conversion utility without server uploads.",
		sanitaxCta: "Open SaniTax",
		sanitaxPreviewLabel: "LOCAL PROCESSING",
		sanitaxPreviewValue: "0 bytes sent to server",
		paymentsEyebrow: "TRUSTED PAYMENTS",
		paymentsTitle: "Official QRIS Merchant: KODE PANDAI",
		paymentsSubtitle: "Verified via Midtrans Indonesia across *.kodepandai.com.",
		paymentsTrigger: "View Official QRIS",
		ossEyebrow: "OPEN SOURCE",
		ossTitle: "@kodepandai",
		ossSubtitle: "Open-source utilities and engineering standards by Kode Pandai.",
		ossCta: "View Repositories",
	},
	principles: {
		eyebrow: "ENGINEERING PRINCIPLES",
		heading: "Built for operational calm.",
		items: [
			{
				index: "01",
				title: "Privacy by Architecture",
				description:
					"Sensitive data processing runs locally in your browser. Raw files never leave your device.",
			},
			{
				index: "02",
				title: "100% Self-Serve",
				description:
					"No sales calls, no agency retainers, and no hidden subscription traps. Instant access on your terms.",
			},
			{
				index: "03",
				title: "Lightweight & Fast",
				description:
					"Static prerendered pages with minimal assets for instant load times and offline resilience.",
			},
			{
				index: "04",
				title: "Merchant Transparency",
				description:
					"All ecosystem transactions across *.kodepandai.com resolve to official merchant KODE PANDAI.",
			},
		],
	},
	lab: {
		eyebrow: "LAB CATALOG",
		heading: "In the Lab",
		subtitle: "Focused experiments and upcoming releases in the Kode Pandai utility pipeline.",
		githubLink: "github.com/kodepandai",
		cards: [
			{
				badge: "BETA",
				status: "beta",
				title: "Lab 02 — Format Validator",
				domain: "lab.kodepandai.com",
				description:
					"Structured document schema validator engineered for daily operational workflows.",
				footer: "Early Access Soon",
			},
			{
				badge: "UPCOMING",
				status: "upcoming",
				title: "Lab 03 — Ops Utility",
				domain: "v.kodepandai.com",
				description:
					"Lightweight operational utility for small modern teams currently in preparation.",
				footer: "Roadmap v1.1",
			},
		],
	},
	verification: {
		eyebrow: "TRUST ANCHOR",
		heading: "Official Merchant Verification",
		description:
			"Verify that every QRIS bill and digital utility you use belongs to official *.kodepandai.com domains.",
		qrisButton: "Open KODE PANDAI QRIS Modal",
		copyEmailButton: "Copy Support Email",
		copiedLabel: "Copied to clipboard",
		domainsTitle: "Official Domain Network",
		domains: [
			{ domain: "kodepandai.com", note: "Umbrella Portal & Trust Anchor" },
			{ domain: "sanitax.kodepandai.com", note: "Coretax Utility (Order ID: STX-*)" },
			{ domain: "*.kodepandai.com", note: "Verified Official Product Subdomains" },
		],
		notice:
			"Kode Pandai is an independent software studio and is not affiliated with any government agency. Never share OTP codes.",
	},
	support: {
		eyebrow: "ASYNCHRONOUS SUPPORT",
		heading: "Contact Support",
		subtitle:
			"Written replies are sent via official email within 1–2 business days. Include your Order ID for billing inquiries.",
		nameLabel: "Name",
		namePlaceholder: "Your full name",
		emailLabel: "Email",
		emailPlaceholder: "name@company.com",
		topicLabel: "Topic",
		topics: [
			{ value: "billing_verification", label: "Billing / QRIS Verification" },
			{ value: "sanitax_support", label: "SaniTax Product Support" },
			{ value: "privacy_request", label: "Data Privacy Request (UU PDP)" },
			{ value: "security_other", label: "Security & Other" },
		],
		messageLabel: "Message & Order ID (Optional)",
		messagePlaceholder: "Describe your issue and include your Order ID (e.g. STX-20261209-001)...",
		turnstileNotice: "Protected by Cloudflare Turnstile & anti-spam validation.",
		submitIdle: "Send Message",
		submitBusy: "Sending...",
		errorValidation:
			"Please check your inputs: name min. 2 chars, valid email, and message min. 10 chars.",
		errorFallback:
			"Message delivery is temporarily unavailable. Your input is preserved—please copy our support email manually.",
		successBadge: "SENT",
		successHeading: "Support Message Received",
		successDescription:
			"Your asynchronous ticket has been logged. A written reply will be sent to your email address.",
		successRefLabel: "Reference ID",
		successEtaLabel: "Estimated Reply",
		successEtaValue: "1–2 business days",
		sendAnother: "Send Another Message",
	},
	qrisModal: {
		title: "Official QRIS: KODE PANDAI",
		subtitle: "Payment Gateway Merchant Identity Verification",
		merchantName: "KODE PANDAI",
		acquirerLabel: "Verified via Midtrans Indonesia",
		scopeNote:
			"Valid exclusively for official digital product payments on *.kodepandai.com (e.g. SaniTax with STX-* Order ID prefix).",
		closeLabel: "Close Modal",
	},
	footer: {
		tagline: "An independent software studio crafting focused, privacy-first web utilities.",
		location: "Indonesia · 100% Self-Serve",
		columns: [
			{
				heading: "Products",
				links: [
					{ label: "SaniTax (LIVE)", href: "https://sanitax.kodepandai.com", external: true },
					{ label: "Product Catalog", href: "/#produk" },
					{ label: "In the Lab", href: "/#lab" },
				],
			},
			{
				heading: "Studio",
				links: [
					{ label: "Principles", href: "/#prinsip" },
					{ label: "Merchant Verification", href: "/#verifikasi" },
					{ label: "Async Support", href: "/#kontak" },
				],
			},
			{
				heading: "Umbrella Legal",
				links: [
					{ label: "Privacy Policy", href: "/privacy" },
					{ label: "Terms of Service", href: "/terms" },
					{ label: "Refund Policy", href: "/refund" },
				],
			},
		],
		copyright: "© 2026 Kode Pandai. All rights reserved.",
	},
	legal: {
		privacyHeading: "Umbrella Privacy Policy",
		termsHeading: "Terms of Service",
		refundHeading: "Refund Policy",
		privacy: {
			routeBadge: "LEGAL · /privacy",
			backHome: "← Back to kodepandai.com",
			heading: "Umbrella Privacy Policy",
			subtitle:
				"Applies to kodepandai.com and all *.kodepandai.com ecosystem utilities (in accordance with Indonesian Law No. 27/2022 on Personal Data Protection).",
			tocTitle: "On This Page",
			sections: [
				{
					id: "zero-tracking",
					title: "1. Data Minimization & Zero-Tracking",
					body: [
						"The kodepandai.com portal uses zero third-party ad trackers or cross-site marketing pixels.",
						"Display preferences (System/Dark/Light theme and ID/EN locale) are stored locally in your browser via localStorage.",
					],
				},
				{
					id: "local-processing",
					title: "2. Client-Side Processing in Sub-Products",
					body: [
						"Utilities such as SaniTax (sanitax.kodepandai.com) process XML/CSV files directly in your browser without uploading raw document contents to Kode Pandai servers.",
					],
				},
				{
					id: "contact-data",
					title: "3. Asynchronous Support Form Data",
					body: [
						"Information submitted via the support form (#kontak)—name, email, topic, and message—is used solely to respond to your inquiry or verify transactions.",
						"The kodepandai.com root site does not store your messages in a persistent database.",
					],
				},
				{
					id: "rights",
					title: "4. Data Subject Rights (UU PDP)",
					body: [
						"You may request access, correction, or deletion of support email correspondence by contacting our support channel under the Data Privacy Request topic.",
					],
				},
			],
		},
		terms: {
			routeBadge: "LEGAL · /terms",
			backHome: "← Back to kodepandai.com",
			heading: "Terms of Service",
			subtitle:
				"Terms governing the use of this portal and all self-serve software utilities under *.kodepandai.com.",
			tocTitle: "On This Page",
			sections: [
				{
					id: "self-serve",
					title: "1. 100% Self-Serve Service (As Is)",
					body: [
						"All Kode Pandai digital utilities are provided 'as is' on a 100% self-serve basis without custom agency services, consulting calls, or bespoke SLAs.",
					],
				},
				{
					id: "merchant-identity",
					title: "2. Official Merchant & Payment Identity",
					body: [
						"Official payments for *.kodepandai.com are processed via Midtrans Indonesia and/or registered payment partners under the merchant name KODE PANDAI.",
						"Each sub-product uses an isolated Order ID prefix (e.g. STX-* for SaniTax).",
					],
				},
				{
					id: "disclaimer",
					title: "3. Government Non-Affiliation Disclaimer",
					body: [
						"Kode Pandai is an independent software studio and is not affiliated with the Directorate General of Taxes (DJP) or any government institution.",
						"Users remain solely responsible for reviewing output files prior to official submission.",
					],
				},
				{
					id: "governing-law",
					title: "4. Governing Law",
					body: [
						"These Terms of Service are governed by and construed in accordance with the laws of the Republic of Indonesia.",
					],
				},
			],
		},
		refund: {
			routeBadge: "LEGAL · /refund",
			backHome: "← Back to kodepandai.com",
			heading: "Refund Policy",
			subtitle:
				"Refund rules for instant-activation digital products across the *.kodepandai.com ecosystem.",
			tocTitle: "On This Page",
			calloutTitle: "All Purchases Are Final & Non-Refundable",
			calloutBody:
				"Because Kode Pandai digital products grant instant activation upon payment confirmation, all purchases are final and non-refundable, except under the following 3 verified technical exceptions:",
			exceptions: [
				"Duplicate payment (double payment) for the exact same Order ID or transaction.",
				"System activation failure exceeding 1×24 business hours after settled payment confirmation.",
				"Critical technical defect in the core system that prevents the utility from functioning and remains unresolved.",
			],
			sections: [
				{
					id: "non-refundable",
					title: "1. General Final & Non-Refundable Rule",
					body: [
						"Users are encouraged to review feature descriptions and available previews before completing payment. Change of mind or mistaken plan selection after activation is not eligible for a refund.",
					],
				},
				{
					id: "technical-exceptions",
					title: "2. Three Verified Technical Exceptions",
					body: [
						"Refund requests are only eligible under one of 3 verified conditions: (a) double payment, (b) activation failure > 1×24 business hours, or (c) unresolved critical technical defect.",
					],
				},
				{
					id: "claim-process",
					title: "3. Request & Verification Process",
					body: [
						"Submit your request via the support form (#kontak) under Billing / QRIS Verification and include your Order ID (e.g. STX-*) and payment receipt. Our team will verify within 1–2 business days.",
					],
				},
			],
		},
	},
};
