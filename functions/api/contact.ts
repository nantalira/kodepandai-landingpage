export interface ContactEnv {
	readonly TURNSTILE_SECRET_KEY?: string;
	readonly RESEND_API_KEY?: string;
	readonly SUPPORT_TO_EMAIL?: string;
	readonly SUPPORT_FROM_EMAIL?: string;
}

export type ContactTopic =
	| "billing_verification"
	| "sanitax_support"
	| "privacy_request"
	| "security_other";

export interface ContactRequestBody {
	readonly name: string;
	readonly email: string;
	readonly topic: ContactTopic;
	readonly message: string;
	readonly turnstileToken: string;
	readonly company_website?: string;
}

const MAX_BODY_BYTES = 16384;
const ALLOWED_ORIGINS = new Set(["https://kodepandai.com", "http://localhost:5173"]);
const ALLOWED_TOPICS = new Set<ContactTopic>([
	"billing_verification",
	"sanitax_support",
	"privacy_request",
	"security_other",
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildCorsHeaders(origin: string | null): Record<string, string> {
	const allowedOrigin = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://kodepandai.com";
	return {
		"Access-Control-Allow-Origin": allowedOrigin,
		"Access-Control-Allow-Methods": "POST, OPTIONS",
		"Access-Control-Allow-Headers": "Content-Type",
		Vary: "Origin",
	};
}

function jsonResponse(
	body: Record<string, unknown>,
	status: number,
	origin: string | null,
): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			...buildCorsHeaders(origin),
		},
	});
}

function stripControlChars(value: string): string {
	let result = "";
	for (let i = 0; i < value.length; i += 1) {
		const code = value.charCodeAt(i);
		const isControl = (code >= 0 && code <= 31 && code !== 10 && code !== 13) || code === 127;
		if (!isControl) {
			result += value[i];
		}
	}
	return result;
}

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function generateReferenceId(): string {
	const year = new Date().getUTCFullYear();
	const bytes = new Uint16Array(1);
	crypto.getRandomValues(bytes);
	const code = 1000 + ((bytes[0] ?? 0) % 9000);
	return `KP-${year}-${code}`;
}

function validatePayload(raw: unknown): ContactRequestBody | null {
	if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
		return null;
	}
	const record = raw as Record<string, unknown>;
	if (
		typeof record.name !== "string" ||
		typeof record.email !== "string" ||
		typeof record.topic !== "string" ||
		typeof record.message !== "string" ||
		typeof record.turnstileToken !== "string"
	) {
		return null;
	}
	if (record.company_website !== undefined && typeof record.company_website !== "string") {
		return null;
	}

	const name = stripControlChars(record.name).trim();
	const email = stripControlChars(record.email).trim();
	const topic = record.topic as ContactTopic;
	const message = stripControlChars(record.message).trim();
	const turnstileToken = record.turnstileToken.trim();
	const companyWebsite = (record.company_website ?? "").trim();

	if (companyWebsite.length > 0) {
		return {
			name,
			email,
			topic,
			message,
			turnstileToken,
			company_website: companyWebsite,
		};
	}

	if (name.length < 2 || name.length > 100) {
		return null;
	}
	if (email.length > 160 || !EMAIL_REGEX.test(email)) {
		return null;
	}
	if (!ALLOWED_TOPICS.has(topic)) {
		return null;
	}
	if (message.length < 10 || message.length > 2000) {
		return null;
	}
	if (turnstileToken.length === 0) {
		return null;
	}

	return {
		name,
		email,
		topic,
		message,
		turnstileToken,
		company_website: "",
	};
}

export async function handleContactRequest(
	request: Request,
	env: ContactEnv,
	fetchImpl: typeof fetch = fetch,
): Promise<Response> {
	const origin = request.headers.get("Origin");

	if (request.method === "OPTIONS") {
		return new Response(null, {
			status: 204,
			headers: buildCorsHeaders(origin),
		});
	}

	if (request.method !== "POST") {
		return jsonResponse({ ok: false, error: "METHOD_NOT_ALLOWED" }, 405, origin);
	}

	const turnstileSecret = env.TURNSTILE_SECRET_KEY?.trim();
	const resendApiKey = env.RESEND_API_KEY?.trim();
	if (!turnstileSecret || !resendApiKey) {
		return jsonResponse({ ok: false, error: "SERVICE_UNAVAILABLE" }, 503, origin);
	}

	const buffer = await request.arrayBuffer();
	if (buffer.byteLength > MAX_BODY_BYTES) {
		return jsonResponse({ ok: false, error: "PAYLOAD_TOO_LARGE" }, 413, origin);
	}
	if (buffer.byteLength === 0) {
		return jsonResponse(
			{ ok: false, error: "INVALID_INPUT", message: "Periksa kembali isian formulir Anda." },
			400,
			origin,
		);
	}

	let parsedJson: unknown;
	try {
		const rawText = new TextDecoder().decode(buffer);
		parsedJson = JSON.parse(rawText);
	} catch {
		return jsonResponse(
			{ ok: false, error: "INVALID_INPUT", message: "Periksa kembali isian formulir Anda." },
			400,
			origin,
		);
	}

	const payload = validatePayload(parsedJson);
	if (!payload) {
		return jsonResponse(
			{ ok: false, error: "INVALID_INPUT", message: "Periksa kembali isian formulir Anda." },
			400,
			origin,
		);
	}

	const referenceId = generateReferenceId();

	if (payload.company_website && payload.company_website.length > 0) {
		return jsonResponse(
			{
				ok: true,
				referenceId,
				estimatedReply: "1-2 business days",
			},
			200,
			origin,
		);
	}

	try {
		const verifyResponse = await fetchImpl(
			"https://challenges.cloudflare.com/turnstile/v0/siteverify",
			{
				method: "POST",
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: new URLSearchParams({
					secret: turnstileSecret,
					response: payload.turnstileToken,
				}).toString(),
			},
		);

		if (!verifyResponse.ok) {
			return jsonResponse(
				{
					ok: false,
					error: "CAPTCHA_FAILED",
					message: "Verifikasi keamanan gagal. Silakan coba lagi.",
				},
				403,
				origin,
			);
		}

		const verifyResult = (await verifyResponse.json()) as { success?: boolean };
		if (!verifyResult.success) {
			return jsonResponse(
				{
					ok: false,
					error: "CAPTCHA_FAILED",
					message: "Verifikasi keamanan gagal. Silakan coba lagi.",
				},
				403,
				origin,
			);
		}
	} catch {
		return jsonResponse(
			{
				ok: false,
				error: "CAPTCHA_FAILED",
				message: "Verifikasi keamanan gagal. Silakan coba lagi.",
			},
			403,
			origin,
		);
	}

	const toEmail = env.SUPPORT_TO_EMAIL?.trim() || "support@kodepandai.com";
	const fromEmail =
		env.SUPPORT_FROM_EMAIL?.trim() || "Kode Pandai Support <no-reply@kodepandai.com>";
	const safeName = escapeHtml(payload.name);
	const safeEmail = escapeHtml(payload.email);
	const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

	try {
		const emailResponse = await fetchImpl("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${resendApiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from: fromEmail,
				to: [toEmail],
				reply_to: payload.email,
				subject: `[Kode Pandai - ${payload.topic}] ${referenceId}`,
				html: `<p><strong>Reference:</strong> ${referenceId}</p><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Topic:</strong> ${payload.topic}</p><hr /><p>${safeMessage}</p>`,
			}),
		});

		if (!emailResponse.ok) {
			return jsonResponse(
				{
					ok: false,
					error: "DELIVERY_FAILED",
					message: "Gagal mengirim pesan sementara. Silakan salin support@kodepandai.com.",
				},
				502,
				origin,
			);
		}
	} catch {
		return jsonResponse(
			{
				ok: false,
				error: "DELIVERY_FAILED",
				message: "Gagal mengirim pesan sementara. Silakan salin support@kodepandai.com.",
			},
			502,
			origin,
		);
	}

	return jsonResponse(
		{
			ok: true,
			referenceId,
			estimatedReply: "1-2 business days",
		},
		200,
		origin,
	);
}

export async function onRequest(context: { request: Request; env: ContactEnv }): Promise<Response> {
	return handleContactRequest(context.request, context.env);
}
