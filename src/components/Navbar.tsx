import { useEffect, useState } from "react";
import { Link } from "react-router";
import { BrandMark } from "~/components/BrandMark";
import { buildSupportEmail, useAppState } from "~/context/app-state";

export function Navbar() {
	const { theme, cycleTheme, locale, toggleLocale, content } = useAppState();
	const [copied, setCopied] = useState(false);
	const [drawerOpen, setDrawerOpen] = useState(false);

	useEffect(() => {
		if (!copied) {
			return;
		}
		const timer = window.setTimeout(() => setCopied(false), 2000);
		return () => window.clearTimeout(timer);
	}, [copied]);

	useEffect(() => {
		if (!drawerOpen) {
			return;
		}
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setDrawerOpen(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [drawerOpen]);

	const handleCopyEmail = async () => {
		const email = buildSupportEmail();
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
		} catch {
			setCopied(true);
		}
	};

	const themeLabel =
		theme === "dark"
			? content.nav.themeDark
			: theme === "light"
				? content.nav.themeLight
				: content.nav.themeSystem;

	return (
		<header className="sticky top-0 z-40 h-16 border-b border-kp-border bg-kp-canvas/85 backdrop-blur-md">
			<div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 lg:px-20">
				<Link
					to="/"
					className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-kp-text"
				>
					<BrandMark className="h-6 w-6" />
					<span className="font-display">Kode Pandai</span>
				</Link>

				<nav aria-label="Primary" className="hidden items-center gap-7 text-sm md:flex">
					<a href="/#produk" className="text-kp-secondary transition-colors hover:text-kp-text">
						{content.nav.products}
					</a>
					<a href="/#prinsip" className="text-kp-secondary transition-colors hover:text-kp-text">
						{content.nav.principles}
					</a>
					<a href="/#verifikasi" className="text-kp-secondary transition-colors hover:text-kp-text">
						{content.nav.verification}
					</a>
					<Link to="/privacy" className="text-kp-secondary transition-colors hover:text-kp-text">
						{content.nav.legal}
					</Link>
				</nav>

				<div className="hidden items-center gap-2 md:flex">
					<a
						href="https://github.com/kodepandai"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex h-[30px] items-center rounded-full border border-kp-border bg-kp-card px-3 text-xs font-medium text-kp-secondary transition-colors hover:border-kp-border-strong hover:text-kp-text"
					>
						{content.nav.github}
					</a>

					<button
						type="button"
						onClick={toggleLocale}
						className="inline-flex h-[30px] items-center rounded-full border border-kp-border bg-kp-card px-3 font-mono text-xs font-medium text-kp-secondary transition-colors hover:border-kp-border-strong hover:text-kp-text"
						aria-label="Toggle language"
					>
						{locale.toUpperCase()}
					</button>

					<button
						type="button"
						onClick={cycleTheme}
						className="inline-flex h-[30px] items-center rounded-full border border-kp-border bg-kp-card px-3 text-xs font-medium text-kp-secondary transition-colors hover:border-kp-border-strong hover:text-kp-text"
						aria-label="Cycle theme"
					>
						{themeLabel}
					</button>

					<button
						type="button"
						onClick={handleCopyEmail}
						className="inline-flex h-[30px] items-center rounded-full border border-kp-border-strong bg-kp-elevated px-3.5 font-mono text-xs font-medium text-kp-text transition-colors hover:border-kp-lime"
					>
						{copied ? content.nav.copiedEmail : content.nav.copyEmail}
					</button>
				</div>

				<button
					type="button"
					onClick={() => setDrawerOpen((prev) => !prev)}
					className="inline-flex h-8 w-9 items-center justify-center rounded-md border border-kp-border bg-kp-card text-kp-text md:hidden"
					aria-expanded={drawerOpen}
					aria-label={drawerOpen ? content.nav.menuClose : content.nav.menuOpen}
				>
					<span className="font-mono text-xs">{drawerOpen ? "✕" : "≡"}</span>
				</button>
			</div>

			{drawerOpen ? (
				<div className="border-b border-kp-border bg-kp-canvas px-5 py-4 md:hidden">
					<nav className="flex flex-col gap-3 text-sm">
						<Link
							to="/#produk"
							onClick={() => setDrawerOpen(false)}
							className="text-kp-secondary hover:text-kp-text"
						>
							{content.nav.products}
						</Link>
						<Link
							to="/#prinsip"
							onClick={() => setDrawerOpen(false)}
							className="text-kp-secondary hover:text-kp-text"
						>
							{content.nav.principles}
						</Link>
						<Link
							to="/#verifikasi"
							onClick={() => setDrawerOpen(false)}
							className="text-kp-secondary hover:text-kp-text"
						>
							{content.nav.verification}
						</Link>
						<Link
							to="/privacy"
							onClick={() => setDrawerOpen(false)}
							className="text-kp-secondary hover:text-kp-text"
						>
							{content.nav.legal}
						</Link>
					</nav>

					<div className="mt-4 flex flex-wrap items-center gap-2 border-t border-kp-border pt-4">
						<button
							type="button"
							onClick={toggleLocale}
							className="inline-flex h-8 items-center rounded-full border border-kp-border bg-kp-card px-3 font-mono text-xs text-kp-text"
						>
							{locale.toUpperCase()}
						</button>
						<button
							type="button"
							onClick={cycleTheme}
							className="inline-flex h-8 items-center rounded-full border border-kp-border bg-kp-card px-3 text-xs text-kp-text"
						>
							{themeLabel}
						</button>
						<button
							type="button"
							onClick={handleCopyEmail}
							className="inline-flex h-8 items-center rounded-full border border-kp-border-strong bg-kp-elevated px-3 font-mono text-xs text-kp-text"
						>
							{copied ? content.nav.copiedEmail : content.nav.copyEmail}
						</button>
					</div>
				</div>
			) : null}
		</header>
	);
}
