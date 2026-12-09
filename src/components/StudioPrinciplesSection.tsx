import { useAppState } from "~/context/app-state";

export function StudioPrinciplesSection() {
	const { content } = useAppState();

	return (
		<section id="prinsip" className="mx-auto max-w-[880px] px-5 py-12 sm:px-0">
			<span className="font-mono text-xs font-semibold uppercase tracking-wider text-kp-muted">
				{content.principles.eyebrow}
			</span>
			<h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-kp-text sm:text-3xl">
				{content.principles.heading}
			</h2>

			<div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{content.principles.items.map((item) => (
					<div
						key={item.index}
						className="rounded-xl border border-kp-border bg-kp-card p-5 transition-colors hover:border-kp-border-strong"
					>
						<span className="font-mono text-xs font-semibold tabular-nums text-kp-lime">
							{item.index}
						</span>
						<h3 className="mt-2.5 font-display text-sm font-bold text-kp-text">{item.title}</h3>
						<p className="mt-2 text-xs leading-relaxed text-kp-secondary">{item.description}</p>
					</div>
				))}
			</div>
		</section>
	);
}
