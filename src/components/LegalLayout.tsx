import { Link } from "react-router";
import { Footer } from "~/components/Footer";
import { Navbar } from "~/components/Navbar";
import type { LegalPageContent } from "~/content/types";

export function LegalLayout({ page }: { readonly page: LegalPageContent }) {
	return (
		<div className="flex min-h-screen flex-col bg-kp-canvas text-kp-text">
			<Navbar />
			<main className="mx-auto w-full max-w-[720px] flex-1 px-5 py-12 sm:px-0">
				<Link
					to="/"
					className="inline-flex items-center font-mono text-xs text-kp-secondary transition-colors hover:text-kp-text"
				>
					{page.backHome}
				</Link>

				<div className="mt-5">
					<span className="inline-flex items-center rounded-full border border-kp-border bg-kp-card px-3 py-1 font-mono text-[11px] text-kp-muted">
						{page.routeBadge}
					</span>
				</div>

				<h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-kp-text sm:text-4xl">
					{page.heading}
				</h1>
				<p className="mt-3 text-sm leading-relaxed text-kp-secondary">{page.subtitle}</p>

				<nav
					aria-label={page.tocTitle}
					className="mt-8 rounded-xl border border-kp-border bg-kp-card p-5"
				>
					<p className="font-mono text-xs font-semibold uppercase tracking-wider text-kp-muted">
						{page.tocTitle}
					</p>
					<ul className="mt-3 space-y-2 text-xs">
						{page.sections.map((section) => (
							<li key={section.id}>
								<a
									href={`#${section.id}`}
									className="text-kp-secondary transition-colors hover:text-kp-lime"
								>
									{section.title}
								</a>
							</li>
						))}
					</ul>
				</nav>

				{page.calloutTitle && page.calloutBody ? (
					<div className="mt-6 rounded-xl border border-kp-lime/40 bg-kp-elevated p-5">
						<h2 className="font-display text-sm font-bold text-kp-text">{page.calloutTitle}</h2>
						<p className="mt-2 text-xs leading-relaxed text-kp-secondary">{page.calloutBody}</p>
						{page.exceptions && page.exceptions.length > 0 ? (
							<ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs text-kp-text">
								{page.exceptions.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ol>
						) : null}
					</div>
				) : null}

				<div className="mt-8 divide-y divide-kp-border border-t border-kp-border">
					{page.sections.map((section) => (
						<section key={section.id} id={section.id} className="py-7">
							<h2 className="font-display text-lg font-bold text-kp-text">{section.title}</h2>
							<div className="mt-3 space-y-3 text-sm leading-relaxed text-kp-secondary">
								{section.body.map((paragraph) => (
									<p key={paragraph}>{paragraph}</p>
								))}
							</div>
						</section>
					))}
				</div>
			</main>
			<Footer />
		</div>
	);
}
