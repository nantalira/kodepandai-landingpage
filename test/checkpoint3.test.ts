import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { type ContactEnv, handleContactRequest } from "../functions/api/contact";

const fixtures = JSON.parse(
	readFileSync(resolve(process.cwd(), "test/fixtures/contract-payload.json"), "utf8"),
) as {
	validPayload: Record<string, unknown>;
	honeypotBotPayload: Record<string, unknown>;
	invalidEmailPayload: Record<string, unknown>;
	emptyTurnstilePayload: Record<string, unknown>;
};

const VALID_ENV: ContactEnv = {
	TURNSTILE_SECRET_KEY: "test-turnstile-secret",
	RESEND_API_KEY: "test-resend-key",
};

function makeRequest(
	body: string | Record<string, unknown>,
	options: { method?: string; origin?: string } = {},
): Request {
	const method = options.method ?? "POST";
	const origin = options.origin ?? "https://kodepandai.com";
	return new Request("https://kodepandai.com/api/contact", {
		method,
		headers: {
			"Content-Type": "application/json",
			Origin: origin,
		},
		body:
			method === "GET" || method === "OPTIONS"
				? undefined
				: typeof body === "string"
					? body
					: JSON.stringify(body),
	});
}

describe("Checkpoint 3 — Contact Edge Function & Security", () => {
	it("returns 200 OK with referenceId for validPayload and escapes HTML in email", async () => {
		let resendBody = "";
		const mockFetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
			const url = String(input);
			if (url.includes("turnstile")) {
				return new Response(JSON.stringify({ success: true }), { status: 200 });
			}
			resendBody = String(init?.body ?? "");
			return new Response(JSON.stringify({ id: "email_123" }), { status: 200 });
		}) as unknown as typeof fetch;

		const res = await handleContactRequest(
			makeRequest(fixtures.validPayload),
			VALID_ENV,
			mockFetch,
		);
		expect(res.status).toBe(200);
		expect(res.headers.get("Access-Control-Allow-Origin")).toBe("https://kodepandai.com");

		const json = (await res.json()) as { ok: boolean; referenceId: string; estimatedReply: string };
		expect(json.ok).toBe(true);
		expect(json.referenceId).toMatch(/^KP-\d{4}-\d{4}$/);
		expect(json.estimatedReply).toBe("1-2 business days");
		expect(resendBody).toContain("support@kodepandai.com");

		const xssPayload = {
			...fixtures.validPayload,
			name: "Andi & <script>",
			message: "Halo <script>alert(1)</script> & tim Kode Pandai.",
		};
		const xssRes = await handleContactRequest(makeRequest(xssPayload), VALID_ENV, mockFetch);
		expect(xssRes.status).toBe(200);
		expect(resendBody).toContain("Andi &amp; &lt;script&gt;");
		expect(resendBody).toContain("&lt;script&gt;alert(1)&lt;/script&gt; &amp; tim Kode Pandai.");
		expect(resendBody).not.toContain("<script>");
	});

	it("returns silent 200 OK for honeypotBotPayload without calling upstream APIs", async () => {
		const mockFetch = vi.fn() as unknown as typeof fetch;
		const res = await handleContactRequest(
			makeRequest(fixtures.honeypotBotPayload),
			VALID_ENV,
			mockFetch,
		);
		expect(res.status).toBe(200);
		const json = (await res.json()) as { ok: boolean };
		expect(json.ok).toBe(true);
		expect(mockFetch).not.toHaveBeenCalled();
	});

	it("rejects invalidEmailPayload and emptyTurnstilePayload with 400 INVALID_INPUT", async () => {
		const mockFetch = vi.fn() as unknown as typeof fetch;

		const resEmail = await handleContactRequest(
			makeRequest(fixtures.invalidEmailPayload),
			VALID_ENV,
			mockFetch,
		);
		expect(resEmail.status).toBe(400);
		expect(((await resEmail.json()) as { error: string }).error).toBe("INVALID_INPUT");

		const resTurnstile = await handleContactRequest(
			makeRequest(fixtures.emptyTurnstilePayload),
			VALID_ENV,
			mockFetch,
		);
		expect(resTurnstile.status).toBe(400);
		expect(((await resTurnstile.json()) as { error: string }).error).toBe("INVALID_INPUT");
	});

	it("handles CORS preflight OPTIONS (204) and rejects GET with 405", async () => {
		const mockFetch = vi.fn() as unknown as typeof fetch;

		const optRes = await handleContactRequest(
			makeRequest("", { method: "OPTIONS", origin: "http://localhost:5173" }),
			VALID_ENV,
			mockFetch,
		);
		expect(optRes.status).toBe(204);
		expect(optRes.headers.get("Access-Control-Allow-Origin")).toBe("http://localhost:5173");

		const getRes = await handleContactRequest(
			makeRequest("", { method: "GET" }),
			VALID_ENV,
			mockFetch,
		);
		expect(getRes.status).toBe(405);
	});

	it("handles 0-byte body, malformed JSON, and boundary message lengths (2000 vs 2001)", async () => {
		const mockFetch = vi.fn(
			async () => new Response(JSON.stringify({ success: true }), { status: 200 }),
		) as unknown as typeof fetch;

		const emptyRes = await handleContactRequest(makeRequest(""), VALID_ENV, mockFetch);
		expect(emptyRes.status).toBe(400);

		const truncatedRes = await handleContactRequest(
			makeRequest('{"name":"Andi"'),
			VALID_ENV,
			mockFetch,
		);
		expect(truncatedRes.status).toBe(400);

		const exact2000 = { ...fixtures.validPayload, message: "a".repeat(2000) };
		const okRes = await handleContactRequest(makeRequest(exact2000), VALID_ENV, mockFetch);
		expect(okRes.status).toBe(200);

		const over2001 = { ...fixtures.validPayload, message: "a".repeat(2001) };
		const badRes = await handleContactRequest(makeRequest(over2001), VALID_ENV, mockFetch);
		expect(badRes.status).toBe(400);
	});

	it("returns 413 PAYLOAD_TOO_LARGE when body exceeds 16384 bytes", async () => {
		const mockFetch = vi.fn() as unknown as typeof fetch;
		const oversizedBody = JSON.stringify({ ...fixtures.validPayload, message: "x".repeat(17000) });
		const res = await handleContactRequest(makeRequest(oversizedBody), VALID_ENV, mockFetch);
		expect(res.status).toBe(413);
		expect(((await res.json()) as { error: string }).error).toBe("PAYLOAD_TOO_LARGE");
	});

	it("fails closed with 503 SERVICE_UNAVAILABLE when secrets are missing", async () => {
		const mockFetch = vi.fn() as unknown as typeof fetch;

		const noTurnstile = await handleContactRequest(
			makeRequest(fixtures.validPayload),
			{ RESEND_API_KEY: "only-resend" },
			mockFetch,
		);
		expect(noTurnstile.status).toBe(503);

		const noResend = await handleContactRequest(
			makeRequest(fixtures.validPayload),
			{ TURNSTILE_SECRET_KEY: "only-turnstile" },
			mockFetch,
		);
		expect(noResend.status).toBe(503);
	});

	it("returns 403 CAPTCHA_FAILED when Turnstile rejects token and 502 DELIVERY_FAILED without leaking internal errors", async () => {
		const failTurnstileFetch = vi.fn(
			async () => new Response(JSON.stringify({ success: false }), { status: 200 }),
		) as unknown as typeof fetch;

		const captchaRes = await handleContactRequest(
			makeRequest(fixtures.validPayload),
			VALID_ENV,
			failTurnstileFetch,
		);
		expect(captchaRes.status).toBe(403);
		expect(((await captchaRes.json()) as { error: string }).error).toBe("CAPTCHA_FAILED");

		const failResendFetch = vi.fn(async (input: RequestInfo | URL) => {
			if (String(input).includes("turnstile")) {
				return new Response(JSON.stringify({ success: true }), { status: 200 });
			}
			throw new Error("INTERNAL_RESEND_SECRET_LEAK");
		}) as unknown as typeof fetch;

		const deliveryRes = await handleContactRequest(
			makeRequest(fixtures.validPayload),
			VALID_ENV,
			failResendFetch,
		);
		expect(deliveryRes.status).toBe(502);
		const text = await deliveryRes.text();
		expect(text).toContain("DELIVERY_FAILED");
		expect(text).not.toContain("INTERNAL_RESEND_SECRET_LEAK");
	});
});
