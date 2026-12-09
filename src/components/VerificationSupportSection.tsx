import { type FormEvent, useEffect, useRef, useState } from "react";
import { buildSupportEmail, useAppState } from "~/context/app-state";

type SupportFormState =
	| { readonly status: "ready" }
	| { readonly status: "submitting" }
	| { readonly status: "success"; readonly referenceId: string }
	| { readonly status: "error"; readonly message: string };

export interface ContactSubmitPayload {
	readonly name: string;
	readonly email: string;
	readonly topic: string;
	readonly message: string;
	readonly turnstileToken: string;
	readonly company_website: string;
}

declare global {
	interface Window {
		turnstile?: {
			render: (
				container: HTMLElement,
				options: {
					sitekey: string;
					callback: (token: string) => void;
					"expired-callback"?: () => void;
					"error-callback"?: () => void;
				},
			) => string;
			reset: (widgetId?: string) => void;
			remove: (widgetId: string) => void;
		};
	}
}

export interface VerificationSupportSectionProps {
	readonly onOpenQris: () => void;
	readonly onSubmitContact?: (payload: ContactSubmitPayload) => Promise<{ referenceId: string }>;
}

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

export function VerificationSupportSection({
	onOpenQris,
	onSubmitContact,
}: VerificationSupportSectionProps) {
	const { content } = useAppState();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [topic, setTopic] = useState<string>(
		content.support.topics[0]?.value ?? "billing_verification",
	);
	const [message, setMessage] = useState("");
	const [honeypot, setHoneypot] = useState("");
	const [turnstileToken, setTurnstileToken] = useState("");
	const [formState, setFormState] = useState<SupportFormState>({ status: "ready" });
	const [copied, setCopied] = useState(false);

	const turnstileRef = useRef<HTMLDivElement | null>(null);
	const widgetIdRef = useRef<string | null>(null);
	const isSuccess = formState.status === "success";

	useEffect(() => {
		if (!copied) {
			return;
		}
		const timer = window.setTimeout(() => setCopied(false), 2000);
		return () => window.clearTimeout(timer);
	}, [copied]);

	useEffect(() => {
		if (
			isSuccess ||
			!TURNSTILE_SITE_KEY ||
			typeof window === "undefined" ||
			!turnstileRef.current
		) {
			return;
		}

		const mountWidget = () => {
			if (
				!window.turnstile ||
				!turnstileRef.current ||
				widgetIdRef.current ||
				!TURNSTILE_SITE_KEY
			) {
				return;
			}
			widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
				sitekey: TURNSTILE_SITE_KEY,
				callback: (token) => setTurnstileToken(token),
				"expired-callback": () => setTurnstileToken(""),
				"error-callback": () => setTurnstileToken(""),
			});
		};

		if (window.turnstile) {
			mountWidget();
		} else {
			const existing = document.querySelector<HTMLScriptElement>(
				'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]',
			);
			const script = existing ?? document.createElement("script");
			if (!existing) {
				script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
				script.async = true;
				script.defer = true;
				document.head.appendChild(script);
			}
			script.addEventListener("load", mountWidget);
			return () => {
				script.removeEventListener("load", mountWidget);
				if (widgetIdRef.current && window.turnstile) {
					window.turnstile.remove(widgetIdRef.current);
					widgetIdRef.current = null;
				}
			};
		}

		return () => {
			if (widgetIdRef.current && window.turnstile) {
				window.turnstile.remove(widgetIdRef.current);
				widgetIdRef.current = null;
			}
		};
	}, [isSuccess]);

	const handleCopyEmail = async () => {
		const addr = buildSupportEmail();
		try {
			await navigator.clipboard.writeText(addr);
			setCopied(true);
		} catch {
			setCopied(true);
		}
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const trimmedName = name.trim();
		const trimmedEmail = email.trim();
		const trimmedMessage = message.trim();

		if (trimmedName.length < 2 || !trimmedEmail.includes("@") || trimmedMessage.length < 10) {
			setFormState({ status: "error", message: content.support.errorValidation });
			return;
		}

		if (TURNSTILE_SITE_KEY && !turnstileToken) {
			setFormState({ status: "error", message: content.support.errorValidation });
			return;
		}

		setFormState({ status: "submitting" });

		const payload: ContactSubmitPayload = {
			name: trimmedName,
			email: trimmedEmail,
			topic,
			message: trimmedMessage,
			turnstileToken,
			company_website: honeypot,
		};

		try {
			if (onSubmitContact) {
				const result = await onSubmitContact(payload);
				setFormState({ status: "success", referenceId: result.referenceId });
				return;
			}

			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});

			const data = (await response.json()) as {
				ok?: boolean;
				referenceId?: string;
				message?: string;
			};

			if (!response.ok || !data.ok || !data.referenceId) {
				if (widgetIdRef.current && window.turnstile) {
					window.turnstile.reset(widgetIdRef.current);
					setTurnstileToken("");
				}
				setFormState({
					status: "error",
					message: data.message ?? content.support.errorFallback,
				});
				return;
			}

			setFormState({ status: "success", referenceId: data.referenceId });
		} catch {
			if (widgetIdRef.current && window.turnstile) {
				window.turnstile.reset(widgetIdRef.current);
				setTurnstileToken("");
			}
			// Zero Data Loss: keep all raw user inputs intact
			setFormState({ status: "error", message: content.support.errorFallback });
		}
	};

	const handleReset = () => {
		setName("");
		setEmail("");
		setMessage("");
		setHoneypot("");
		setTurnstileToken("");
		if (widgetIdRef.current && window.turnstile) {
			window.turnstile.reset(widgetIdRef.current);
		}
		setFormState({ status: "ready" });
	};

	return (
		<section id="verifikasi" className="mx-auto max-w-[880px] px-5 py-12 pb-20 sm:px-0">
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				<div className="flex flex-col justify-between rounded-2xl border border-kp-border bg-kp-card p-6">
					<div>
						<span className="font-mono text-xs font-semibold uppercase tracking-wider text-kp-verified">
							{content.verification.eyebrow}
						</span>
						<h2 className="mt-2 font-display text-xl font-bold text-kp-text">
							{content.verification.heading}
						</h2>
						<p className="mt-2 text-xs leading-relaxed text-kp-secondary">
							{content.verification.description}
						</p>

						<div className="mt-5 space-y-2">
							<p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-kp-muted">
								{content.verification.domainsTitle}
							</p>
							{content.verification.domains.map((item) => (
								<div
									key={item.domain}
									className="flex items-center justify-between gap-2 rounded-lg border border-kp-border bg-kp-elevated px-3 py-2 text-xs"
								>
									<span className="font-mono font-medium text-kp-text">{item.domain}</span>
									<span className="text-[11px] text-kp-muted">{item.note}</span>
								</div>
							))}
						</div>
					</div>

					<div className="mt-5 space-y-3">
						<div className="flex flex-wrap gap-2">
							<button
								type="button"
								onClick={onOpenQris}
								className="inline-flex h-9 items-center rounded-lg border border-kp-border-strong bg-kp-elevated px-3.5 text-xs font-semibold text-kp-text transition-colors hover:border-kp-lime"
							>
								{content.verification.qrisButton}
							</button>
							<button
								type="button"
								onClick={handleCopyEmail}
								className="inline-flex h-9 items-center rounded-lg border border-kp-border bg-kp-card px-3.5 font-mono text-xs text-kp-secondary transition-colors hover:text-kp-text"
							>
								{copied ? content.verification.copiedLabel : content.verification.copyEmailButton}
							</button>
						</div>
						<p className="rounded-lg border border-kp-border bg-kp-elevated/60 p-3 text-[11px] leading-relaxed text-kp-muted">
							{content.verification.notice}
						</p>
					</div>
				</div>

				<div id="kontak" className="rounded-2xl border border-kp-border bg-kp-card p-6">
					{formState.status === "success" ? (
						<div className="flex h-full flex-col justify-between space-y-6">
							<div>
								<span className="inline-flex items-center gap-1.5 rounded-full border border-kp-verified/30 bg-kp-verified/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-kp-verified">
									✓ {content.support.successBadge}
								</span>
								<h2 className="mt-3 font-display text-xl font-bold text-kp-text">
									{content.support.successHeading}
								</h2>
								<p className="mt-2 text-xs leading-relaxed text-kp-secondary">
									{content.support.successDescription}
								</p>

								<div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-kp-border bg-kp-elevated p-4">
									<div>
										<span className="block font-mono text-[10px] uppercase text-kp-muted">
											{content.support.successRefLabel}
										</span>
										<span className="mt-1 block font-mono text-sm font-bold tabular-nums text-kp-lime">
											{formState.referenceId}
										</span>
									</div>
									<div>
										<span className="block font-mono text-[10px] uppercase text-kp-muted">
											{content.support.successEtaLabel}
										</span>
										<span className="mt-1 block text-xs font-medium text-kp-text">
											{content.support.successEtaValue}
										</span>
									</div>
								</div>
							</div>

							<button
								type="button"
								onClick={handleReset}
								className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-kp-border-strong bg-kp-elevated px-4 text-xs font-semibold text-kp-text transition-colors hover:border-kp-lime"
							>
								{content.support.sendAnother}
							</button>
						</div>
					) : (
						<form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
							<div>
								<span className="font-mono text-xs font-semibold uppercase tracking-wider text-kp-muted">
									{content.support.eyebrow}
								</span>
								<h2 className="mt-1 font-display text-xl font-bold text-kp-text">
									{content.support.heading}
								</h2>
								<p className="mt-1 text-xs leading-relaxed text-kp-secondary">
									{content.support.subtitle}
								</p>
							</div>

							{formState.status === "error" ? (
								<div
									role="alert"
									className="rounded-lg border border-kp-error/40 bg-kp-error/10 p-3 text-xs text-kp-error"
								>
									<p>{formState.message}</p>
									<button
										type="button"
										onClick={handleCopyEmail}
										className="mt-1.5 font-mono text-[11px] font-semibold underline"
									>
										{copied
											? content.verification.copiedLabel
											: content.verification.copyEmailButton}
									</button>
								</div>
							) : null}

							<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
								<label className="block text-xs">
									<span className="mb-1 block font-mono text-[11px] text-kp-secondary">
										{content.support.nameLabel}
									</span>
									<input
										type="text"
										name="name"
										value={name}
										onChange={(e) => setName(e.target.value)}
										placeholder={content.support.namePlaceholder}
										disabled={formState.status === "submitting"}
										className="h-9 w-full rounded-lg border border-kp-border bg-kp-elevated px-3 text-xs text-kp-text placeholder:text-kp-muted focus:border-kp-lime focus:outline-none"
									/>
								</label>

								<label className="block text-xs">
									<span className="mb-1 block font-mono text-[11px] text-kp-secondary">
										{content.support.emailLabel}
									</span>
									<input
										type="email"
										name="email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										placeholder={content.support.emailPlaceholder}
										disabled={formState.status === "submitting"}
										className="h-9 w-full rounded-lg border border-kp-border bg-kp-elevated px-3 text-xs text-kp-text placeholder:text-kp-muted focus:border-kp-lime focus:outline-none"
									/>
								</label>
							</div>

							<label className="block text-xs">
								<span className="mb-1 block font-mono text-[11px] text-kp-secondary">
									{content.support.topicLabel}
								</span>
								<select
									name="topic"
									value={topic}
									onChange={(e) => setTopic(e.target.value)}
									disabled={formState.status === "submitting"}
									className="h-9 w-full rounded-lg border border-kp-border bg-kp-elevated px-3 text-xs text-kp-text focus:border-kp-lime focus:outline-none"
								>
									{content.support.topics.map((opt) => (
										<option key={opt.value} value={opt.value}>
											{opt.label}
										</option>
									))}
								</select>
							</label>

							<label className="block text-xs">
								<span className="mb-1 block font-mono text-[11px] text-kp-secondary">
									{content.support.messageLabel}
								</span>
								<textarea
									name="message"
									rows={3}
									value={message}
									onChange={(e) => setMessage(e.target.value)}
									placeholder={content.support.messagePlaceholder}
									disabled={formState.status === "submitting"}
									className="w-full rounded-lg border border-kp-border bg-kp-elevated p-3 text-xs text-kp-text placeholder:text-kp-muted focus:border-kp-lime focus:outline-none"
								/>
							</label>

							<input
								type="text"
								name="company_website"
								value={honeypot}
								onChange={(e) => setHoneypot(e.target.value)}
								tabIndex={-1}
								autoComplete="off"
								aria-hidden="true"
								className="hidden"
							/>

							<div ref={turnstileRef} className="min-h-[1px]" />

							<div className="flex items-center justify-between gap-3 pt-1">
								<span className="text-[11px] text-kp-muted">{content.support.turnstileNotice}</span>
								<button
									type="submit"
									disabled={formState.status === "submitting"}
									className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-kp-lime px-4 text-xs font-semibold text-kp-lime-fg transition-opacity hover:opacity-90 disabled:opacity-60"
								>
									{formState.status === "submitting"
										? content.support.submitBusy
										: content.support.submitIdle}
								</button>
							</div>
						</form>
					)}
				</div>
			</div>
		</section>
	);
}
