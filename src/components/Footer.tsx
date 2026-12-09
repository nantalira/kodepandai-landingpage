import { Link } from "react-router";
import { BrandMark } from "~/components/BrandMark";
import { useAppState } from "~/context/app-state";

export function Footer() {
	const { content } = useAppState();

	return (
		<footer className="border-t border-kp-border bg-kp-canvas">
			<div className="mx-auto max-w-[880px] px-5 py-12 lg:px-0">
				<div className="grid grid-cols-1 gap-8 md:grid-cols-4">
					<div className="space-y-3">
						<Link to="/" className="flex items-center gap-2.5 text-sm font-semibold text-kp-text">
							<BrandMark className="h-6 w-6" />
							<span className="font-display">Kode Pandai</span>
						</Link>
						<p className="text-xs leading-relaxed text-kp-muted">{content.footer.tagline}</p>
						<p className="font-mono text-[11px] text-kp-secondary">{content.footer.location}</p>
					</div>

					{content.footer.columns.map((column) => (
						<div key={column.heading} className="space-y-3">
							<h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-kp-text">
								{column.heading}
							</h3>
							<ul className="space-y-2 text-xs text-kp-secondary">
								{column.links.map((item) => (
									<li key={item.label}>
										{item.external ? (
											<a
												href={item.href}
												target="_blank"
												rel="noopener noreferrer"
												className="transition-colors hover:text-kp-text"
											>
												{item.label} ↗
											</a>
										) : item.href.startsWith("/#") ? (
											<a href={item.href} className="transition-colors hover:text-kp-text">
												{item.label}
											</a>
										) : (
											<Link to={item.href} className="transition-colors hover:text-kp-text">
												{item.label}
											</Link>
										)}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-kp-border pt-6 text-xs text-kp-muted sm:flex-row sm:items-center">
					<span>{content.footer.copyright}</span>
					<span className="font-mono">*.kodepandai.com</span>
				</div>
			</div>
		</footer>
	);
}
