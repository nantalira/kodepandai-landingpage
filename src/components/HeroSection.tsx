import { useAppState } from "~/context/app-state";

export function HeroSection() {
	const { content } = useAppState();

	return (
		<section className="relative overflow-hidden pt-10 pb-12 sm:pt-14">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-10 opacity-40 dark:opacity-25"
				style={{
					backgroundImage:
						"linear-gradient(to right, var(--kp-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--kp-border-subtle) 1px, transparent 1px)",
					backgroundSize: "48px 48px",
					maskImage: "radial-gradient(ellipse 70% 60% at 50% 25%, #000 40%, transparent 100%)",
					WebkitMaskImage:
						"radial-gradient(ellipse 70% 60% at 50% 25%, #000 40%, transparent 100%)",
				}}
			/>

			<div className="mx-auto max-w-[840px] px-5 text-center sm:px-0">
				<div className="inline-flex h-7 items-center gap-2 rounded-full border border-kp-border bg-kp-card px-3.5 font-mono text-xs text-kp-secondary">
					<span className="h-1.5 w-1.5 rounded-full bg-kp-lime" aria-hidden="true" />
					<span>{content.hero.eyebrow}</span>
				</div>

				<h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-kp-text sm:text-6xl sm:leading-[1.08]">
					{content.hero.titleLead}
					<br />
					<span className="text-kp-lime">{content.hero.titleAccent}</span>
				</h1>

				<p className="mx-auto mt-5 max-w-[600px] text-base leading-relaxed text-kp-secondary sm:text-lg">
					{content.hero.subtitle}
				</p>

				<div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
					<a
						href="#produk"
						className="inline-flex h-[42px] w-full items-center justify-center rounded-lg bg-kp-lime px-5 text-sm font-semibold text-kp-lime-fg transition-opacity hover:opacity-90 sm:w-auto"
					>
						{content.hero.primaryCta}
					</a>
					<a
						href="#prinsip"
						className="inline-flex h-[42px] w-full items-center justify-center rounded-lg border border-kp-border bg-kp-card px-5 text-sm font-medium text-kp-text transition-colors hover:border-kp-border-strong sm:w-auto"
					>
						{content.hero.secondaryCta}
					</a>
				</div>
			</div>
		</section>
	);
}
