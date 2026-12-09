import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildRouteMeta } from "../src/lib/seo";

function readPngDimensions(filePath: string): { width: number; height: number } {
	const buf = readFileSync(filePath);
	expect(buf.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
	const width = buf.readUInt32BE(16);
	const height = buf.readUInt32BE(20);
	return { width, height };
}

describe("Checkpoint 4 — Production Release & Entity SEO", () => {
	it("provides valid brand icons and OG social card assets in public/", () => {
		const fav = readFileSync(resolve(process.cwd(), "public/favicon.svg"), "utf8");
		expect(fav).toContain("<svg");

		expect(readPngDimensions(resolve(process.cwd(), "public/apple-touch-icon.png"))).toEqual({
			width: 180,
			height: 180,
		});
		expect(readPngDimensions(resolve(process.cwd(), "public/logo-mark.png"))).toEqual({
			width: 512,
			height: 512,
		});
		expect(readPngDimensions(resolve(process.cwd(), "public/og-cover.png"))).toEqual({
			width: 1200,
			height: 630,
		});
	});

	it("provides sitemap.xml and robots.txt for all canonical routes", () => {
		const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
		expect(sitemap).toContain("https://kodepandai.com/</loc>");
		expect(sitemap).toContain("https://kodepandai.com/privacy</loc>");
		expect(sitemap).toContain("https://kodepandai.com/terms</loc>");
		expect(sitemap).toContain("https://kodepandai.com/refund</loc>");

		const robots = readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf8");
		expect(robots).toContain("Allow: /");
		expect(robots).toContain("Sitemap: https://kodepandai.com/sitemap.xml");
	});

	it("builds Open Graph, Twitter Card, and canonical metadata for routes", () => {
		const meta = buildRouteMeta({
			title: "Kode Pandai",
			description: "Studio perangkat lunak independen.",
			path: "/privacy",
		});

		expect(meta).toContainEqual({
			tagName: "link",
			rel: "canonical",
			href: "https://kodepandai.com/privacy",
		});
		expect(meta).toContainEqual({
			property: "og:image",
			content: "https://kodepandai.com/og-cover.png",
		});
		expect(meta).toContainEqual({
			name: "twitter:card",
			content: "summary_large_image",
		});
	});
});
