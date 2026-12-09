export type ProductStatus = "live" | "beta" | "upcoming" | "verified";

export type ProductCategory = "tax" | "payments" | "opensource" | "utilities";

export interface ProductItem {
	readonly id: string;
	readonly name: string;
	readonly status: ProductStatus;
	readonly category: ProductCategory;
	readonly url: string;
	readonly domainLabel: string;
	readonly orderPrefix?: string;
	readonly featured?: boolean;
	readonly summary: {
		readonly id: string;
		readonly en: string;
	};
}

export const PRODUCTS: readonly ProductItem[] = [
	{
		id: "sanitax",
		name: "SaniTax",
		status: "live",
		category: "tax",
		url: "https://sanitax.kodepandai.com",
		domainLabel: "sanitax.kodepandai.com",
		orderPrefix: "STX",
		featured: true,
		summary: {
			id: "Utilitas konversi dan sanitasi XML/CSV Coretax DJP berbasis browser tanpa unggah data sensitif ke server.",
			en: "Browser-based Coretax XML/CSV sanitization and conversion utility without uploading sensitive tax files.",
		},
	},
	{
		id: "qris-kodepandai",
		name: "KODE PANDAI QRIS",
		status: "verified",
		category: "payments",
		url: "https://kodepandai.com/#verifikasi-qris",
		domainLabel: "*.kodepandai.com",
		summary: {
			id: "Merchant QRIS resmi terdaftar pada Midtrans Indonesia untuk seluruh pembayaran ekosistem *.kodepandai.com.",
			en: "Official QRIS Merchant registered on Midtrans Indonesia for all *.kodepandai.com ecosystem payments.",
		},
	},
	{
		id: "opensource-kodepandai",
		name: "@kodepandai",
		status: "live",
		category: "opensource",
		url: "https://github.com/kodepandai",
		domainLabel: "github.com/kodepandai",
		summary: {
			id: "Kumpulan utilitas sumber terbuka, skrip produktivitas, dan standar rekayasa studio Kode Pandai.",
			en: "Open-source utilities, productivity scripts, and engineering standards from Kode Pandai studio.",
		},
	},
	{
		id: "lab-03-upcoming",
		name: "Lab 03 — Ops Utility",
		status: "upcoming",
		category: "utilities",
		url: "https://kodepandai.com/#produk",
		domainLabel: "v.kodepandai.com",
		summary: {
			id: "Utilitas operasional ringan untuk tim kecil yang sedang disiapkan pada jalur rilis berikutnya.",
			en: "Lightweight operational utility for small teams currently in preparation for the next release.",
		},
	},
] as const;

export function getPublishedProducts(): readonly ProductItem[] {
	return PRODUCTS;
}
