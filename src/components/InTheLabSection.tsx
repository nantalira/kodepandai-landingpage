import { useAppState } from "~/context/app-state";

export function InTheLabSection() {
	const { content } = useAppState();

	return (
		<section id="lab" className="mx-auto max-w-[880px] px-5 py-12 sm:px-0">
			<span className="font-mono text-xs font-semibold uppercase tracking-wider text-kp-muted">
				{content.lab.eyebrow}
			</span>
			<div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
				<div>
					<h2 className="font-display text-2xl font-bold tracking-tight text-kp-text sm:text-3xl">
						{content.lab.heading}
					</h2>
					<p className="mt-1.5 text-sm text-kp-secondary">{content.lab.subtitle}</p>
				</div>
				<a
					href="https://github.com/kodepandai"
					target="_blank"
					rel="noopener noreferrer"
					className="font-mono text-xs font-medium text-kp-secondary transition-colors hover:text-kp-text"
				>
					{content.lab.githubLink} ↗
				</a>
			</div>

			<div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
				{content.lab.cards.map((card) => {
					const isBeta = card.status === "beta";
					return (
						<div
							key={card.title}
							className="flex min-h-[164px] flex-col justify-between rounded-xl border border-kp-border bg-kp-card p-5"
						>
							<div>
								<div className="flex items-center justify-between gap-2">
									<span className="font-mono text-xs text-kp-muted">{card.domain}</span>
									<span
										className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
											isBeta
												? "border-kp-beta/30 bg-kp-beta/10 text-kp-beta"
												: "border-kp-upcoming/30 bg-kp-upcoming/10 text-kp-upcoming"
										}`}
									>
										{card.badge}
									</span>
								</div>
								<h3 className="mt-3 font-display text-base font-bold text-kp-text">{card.title}</h3>
								<p className="mt-1.5 text-xs leading-relaxed text-kp-secondary">
									{card.description}
								</p>
							</div>
							<span className="mt-4 font-mono text-[11px] text-kp-muted">{card.footer}</span>
						</div>
					);
				})}
			</div>
		</section>
	);
}
