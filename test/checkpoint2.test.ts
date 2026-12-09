import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { enContent } from "../src/content/en";
import { idContent } from "../src/content/id";
import { buildSupportEmail } from "../src/context/app-state";

function collectFiles(dir: string): string[] {
	const entries = readdirSync(dir);
	const files: string[] = [];
	for (const entry of entries) {
		const fullPath = join(dir, entry);
		if (statSync(fullPath).isDirectory()) {
			files.push(...collectFiles(fullPath));
		} else {
			files.push(fullPath);
		}
	}
	return files;
}

describe("Checkpoint 2 — Interface Layer", () => {
	it("assembles support email client-side without raw mailto links in src/", () => {
		expect(buildSupportEmail()).toBe("support@kodepandai.com");

		const srcFiles = collectFiles(resolve(process.cwd(), "src"));
		for (const file of srcFiles) {
			const content = readFileSync(file, "utf8");
			expect(content).not.toContain("mailto:");
		}
	});

	it("provides 4 studio principles and 2 lab cards in both locales", () => {
		expect(idContent.principles.items).toHaveLength(4);
		expect(enContent.principles.items).toHaveLength(4);
		expect(idContent.lab.cards).toHaveLength(2);
		expect(enContent.lab.cards).toHaveLength(2);
	});

	it("includes Non-Refundable rule and 3 verified technical exceptions on /refund", () => {
		expect(idContent.legal.refund.calloutTitle).toContain("Non-Refundable");
		expect(enContent.legal.refund.calloutTitle).toContain("Non-Refundable");
		expect(idContent.legal.refund.exceptions).toHaveLength(3);
		expect(enContent.legal.refund.exceptions).toHaveLength(3);
	});

	it("provides complete TOC sections for /privacy, /terms, and /refund in both locales", () => {
		expect(idContent.legal.privacy.sections.length).toBeGreaterThanOrEqual(4);
		expect(enContent.legal.privacy.sections.length).toBeGreaterThanOrEqual(4);
		expect(idContent.legal.terms.sections.length).toBeGreaterThanOrEqual(4);
		expect(enContent.legal.terms.sections.length).toBeGreaterThanOrEqual(4);
		expect(idContent.legal.refund.sections.length).toBeGreaterThanOrEqual(3);
		expect(enContent.legal.refund.sections.length).toBeGreaterThanOrEqual(3);
	});
});
