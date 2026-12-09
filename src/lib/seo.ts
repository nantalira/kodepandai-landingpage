import { getPublishedProducts } from "~/data/products";

export interface JsonLdGraph {
	readonly "@context": "https://schema.org";
	readonly "@graph": readonly Record<string, unknown>[];
}

export function buildJsonLdGraph(): JsonLdGraph {
	const products = getPublishedProducts().filter((item) => item.status === "live");

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": "https://kodepandai.com/#organization",
				name: "Kode Pandai",
				url: "https://kodepandai.com",
				logo: "https://kodepandai.com/logo-mark.png",
				sameAs: ["https://github.com/kodepandai"],
			},
			{
				"@type": "WebSite",
				"@id": "https://kodepandai.com/#website",
				url: "https://kodepandai.com",
				name: "Kode Pandai",
				description: "Independent software studio & digital product lab (*.kodepandai.com).",
				publisher: {
					"@id": "https://kodepandai.com/#organization",
				},
			},
			{
				"@type": "ItemList",
				"@id": "https://kodepandai.com/#products",
				name: "Kode Pandai Ecosystem Products",
				itemListElement: products.map((product, index) => ({
					"@type": "ListItem",
					position: index + 1,
					name: product.name,
					url: product.url,
				})),
			},
		],
	};
}
