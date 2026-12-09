import { SpotlightCard } from "~/components/SpotlightCard";
import { useAppState } from "~/context/app-state";

export function HeroBentoGrid({ onOpenQris }: { readonly onOpenQris: () => void }) {
	const { content } = useAppState();

	return (
		<section id="produk" className="mx-auto max-w-[840px] px-5 pb-16 sm:px-0">
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				<SpotlightCard featured className="p-6 md:min-h-[278px]">
					<div className="flex h-full flex-col justify-between gap-5">
						<div>
							<div className="flex items-center justify-between gap-2">
								<span className="font-mono text-xs text-kp-muted">sanitax.kodepandai.com</span>
								<span className="inline-flex items-center gap-1.5 rounded-full border border-kp-verified/30 bg-kp-verified/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-kp-verified">
									<span className="h-1.5 w-1.5 rounded-full bg-kp-verified" />
									{content.bento.sanitaxBadge}
								</span>
							</div>

							<h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-kp-text">
								SaniTax
							</h2>
							<p className="mt-2 text-sm leading-relaxed text-kp-secondary">
								{content.bento.sanitaxTagline}
							</p>
						</div>

						<div className="rounded-xl border border-kp-border bg-kp-elevated p-3.5">
							<div className="flex items-center justify-between font-mono text-[11px]">
								<span className="text-kp-muted">{content.bento.sanitaxPreviewLabel}</span>
								<span className="tabular-nums text-kp-verified">
									{content.bento.sanitaxPreviewValue}
								</span>
							</div>
							<div className="mt-3 flex items-center justify-between">
								<span className="font-mono text-xs text-kp-muted">Order ID: STX-*</span>
								<a
									href="https://sanitax.kodepandai.com"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-1 rounded-md bg-kp-lime px-3 py-1.5 text-xs font-semibold text-kp-lime-fg transition-opacity hover:opacity-90"
								>
									{content.bento.sanitaxCta} ↗
								</a>
							</div>
						</div>
					</div>
				</SpotlightCard>

				<div className="grid grid-cols-1 gap-4">
					<SpotlightCard className="p-5 md:min-h-[134px]">
						<div className="flex h-full items-center justify-between gap-4">
							<div className="min-w-0">
								<span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-kp-verified">
									{content.bento.paymentsEyebrow}
								</span>
								<h2 className="mt-1 font-display text-base font-bold text-kp-text">
									{content.bento.paymentsTitle}
								</h2>
								<p className="mt-1 text-xs leading-relaxed text-kp-secondary">
									{content.bento.paymentsSubtitle}
								</p>
								<button
									type="button"
									onClick={onOpenQris}
									className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs font-medium text-kp-lime hover:underline"
								>
									{content.bento.paymentsTrigger} →
								</button>
							</div>

							<button
								type="button"
								onClick={onOpenQris}
								aria-label={content.bento.paymentsTrigger}
								className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-xl border border-kp-border-strong bg-white p-1.5 text-zinc-900 transition-transform hover:scale-105"
							>
								<svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
									<rect x="2" y="2" width="10" height="10" rx="1.5" fill="currentColor" />
									<rect x="4" y="4" width="6" height="6" fill="white" />
									<rect x="5.5" y="5.5" width="3" height="3" fill="currentColor" />
									<rect x="24" y="2" width="10" height="10" rx="1.5" fill="currentColor" />
									<rect x="26" y="4" width="6" height="6" fill="white" />
									<rect x="27.5" y="5.5" width="3" height="3" fill="currentColor" />
									<rect x="2" y="24" width="10" height="10" rx="1.5" fill="currentColor" />
									<rect x="4" y="26" width="6" height="6" fill="white" />
									<rect x="5.5" y="27.5" width="3" height="3" fill="currentColor" />
									<rect x="15" y="4" width="6" height="4" fill="currentColor" />
									<rect x="15" y="14" width="6" height="6" fill="currentColor" />
									<rect x="24" y="16" width="8" height="4" fill="currentColor" />
									<rect x="16" y="24" width="6" height="8" fill="currentColor" />
									<rect x="26" y="26" width="6" height="6" fill="currentColor" />
								</svg>
							</button>
						</div>
					</SpotlightCard>

					<SpotlightCard className="p-5 md:min-h-[128px]">
						<div className="flex h-full flex-col justify-between">
							<div>
								<span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-kp-muted">
									{content.bento.ossEyebrow}
								</span>
								<div className="mt-1 flex items-center justify-between gap-2">
									<h2 className="font-display text-base font-bold text-kp-text">
										{content.bento.ossTitle}
									</h2>
									<a
										href="https://github.com/kodepandai"
										target="_blank"
										rel="noopener noreferrer"
										className="font-mono text-xs font-medium text-kp-secondary hover:text-kp-text"
									>
										{content.bento.ossCta} ↗
									</a>
								</div>
							</div>
							<p className="mt-2 text-xs leading-relaxed text-kp-secondary">
								{content.bento.ossSubtitle}
							</p>
						</div>
					</SpotlightCard>
				</div>
			</div>
		</section>
	);
}
