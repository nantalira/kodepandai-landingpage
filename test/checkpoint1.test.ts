import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { enContent } from "../src/content/en";
import { idContent } from "../src/content/id";
import { getPublishedProducts } from "../src/data/products";
import { buildJsonLdGraph } from "../src/lib/seo";

describe("Checkpoint 1 — Core Foundation", () => {
	it("exposes valid product catalog with SaniTax LIVE", () => {
		const products = getPublishedProducts();
		expect(products.length).toBeGreaterThanOrEqual(4);

		const ids = new Set(products.map((item) => item.id));
		expect(ids.size).toBe(products.length);

		const sanitax = products.find((item) => item.id === "sanitax");
		expect(sanitax).toBeDefined();
		expect(sanitax?.status).toBe("live");
		expect(sanitax?.url).toBe("https://sanitax.kodepandai.com");
		expect(sanitax?.orderPrefix).toBe("STX");
	});

	it("keeps Hero H1 'Clever code. Easier days.' in English on both locales", () => {
		expect(idContent.hero.titleLead).toBe("Clever code.");
		expect(idContent.hero.titleAccent).toBe("Easier days.");
		expect(enContent.hero.titleLead).toBe("Clever code.");
		expect(enContent.hero.titleAccent).toBe("Easier days.");
		expect(Object.keys(idContent)).toEqual(Object.keys(enContent));
	});

	it("builds valid JSON-LD @graph with Organization, WebSite, and ItemList", () => {
		const graph = buildJsonLdGraph();
		expect(graph["@context"]).toBe("https://schema.org");
		const types = graph["@graph"].map((node) => node["@type"]);
		expect(types).toContain("Organization");
		expect(types).toContain("WebSite");
		expect(types).toContain("ItemList");
	});

	it("configures required security headers in public/_headers", () => {
		const headersPath = resolve(process.cwd(), "public/_headers");
		const content = readFileSync(headersPath, "utf8");
		expect(content).toContain("Content-Security-Policy:");
		expect(content).toContain("https://challenges.cloudflare.com");
		expect(content).toContain("Referrer-Policy: no-referrer");
		expect(content).toContain("X-Content-Type-Options: nosniff");
		expect(content).toContain("X-Frame-Options: DENY");
		expect(content).toContain("Permissions-Policy: camera=(), microphone=(), geolocation=()");
	});

	it("provides static public/404.html with anti-FOUC script", () => {
		const notFoundPath = resolve(process.cwd(), "public/404.html");
		const html = readFileSync(notFoundPath, "utf8");
		expect(html).toContain("HTTP 404");
		expect(html).toContain("kp-theme");
	});
});
