import { useEffect } from "react";
import { useAppState } from "~/context/app-state";

export function QrisModal({
	open,
	onClose,
}: {
	readonly open: boolean;
	readonly onClose: () => void;
}) {
	const { content } = useAppState();

	useEffect(() => {
		if (!open) {
			return;
		}
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose]);

	if (!open) {
		return null;
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: Escape key is handled globally on window
		// biome-ignore lint/a11y/noStaticElementInteractions: Modal backdrop click-to-close
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
			onClick={onClose}
		>
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: Prevent backdrop click propagation */}
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="qris-modal-title"
				onClick={(event) => event.stopPropagation()}
				className="w-full max-w-[410px] rounded-2xl border border-kp-border-strong bg-kp-card p-6 shadow-2xl"
			>
				<div className="flex items-start justify-between gap-3">
					<div>
						<span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-kp-verified">
							{content.qrisModal.acquirerLabel}
						</span>
						<h2 id="qris-modal-title" className="mt-1 font-display text-lg font-bold text-kp-text">
							{content.qrisModal.title}
						</h2>
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label={content.qrisModal.closeLabel}
						className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-kp-border bg-kp-elevated font-mono text-xs text-kp-secondary hover:text-kp-text"
					>
						✕
					</button>
				</div>

				<p className="mt-1 text-xs text-kp-secondary">{content.qrisModal.subtitle}</p>

				<div className="mt-5 rounded-xl border border-kp-border bg-white p-5 text-center text-zinc-900">
					<div className="mb-3 flex items-center justify-between border-b border-zinc-200 pb-2 text-xs font-bold tracking-wide">
						<span>QRIS</span>
						<span className="font-mono">{content.qrisModal.merchantName}</span>
					</div>

					<div className="mx-auto flex h-44 w-44 items-center justify-center rounded-lg border border-zinc-200 p-3">
						<svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
							<rect x="2" y="2" width="18" height="18" rx="2" fill="currentColor" />
							<rect x="6" y="6" width="10" height="10" fill="white" />
							<rect x="9" y="9" width="4" height="4" fill="currentColor" />
							<rect x="44" y="2" width="18" height="18" rx="2" fill="currentColor" />
							<rect x="48" y="6" width="10" height="10" fill="white" />
							<rect x="51" y="9" width="4" height="4" fill="currentColor" />
							<rect x="2" y="44" width="18" height="18" rx="2" fill="currentColor" />
							<rect x="6" y="48" width="10" height="10" fill="white" />
							<rect x="9" y="51" width="4" height="4" fill="currentColor" />
							<rect x="26" y="4" width="6" height="6" fill="currentColor" />
							<rect x="34" y="10" width="6" height="6" fill="currentColor" />
							<rect x="24" y="24" width="16" height="16" rx="2" fill="currentColor" />
							<rect x="28" y="28" width="8" height="8" fill="white" />
							<rect x="46" y="26" width="14" height="6" fill="currentColor" />
							<rect x="4" y="26" width="14" height="6" fill="currentColor" />
							<rect x="26" y="46" width="8" height="14" fill="currentColor" />
							<rect x="40" y="46" width="18" height="12" fill="currentColor" />
						</svg>
					</div>

					<p className="mt-3 font-mono text-[11px] font-semibold text-zinc-700">
						ID MERCHANT: KODE PANDAI · *.kodepandai.com
					</p>
				</div>

				<p className="mt-4 rounded-lg border border-kp-border bg-kp-elevated p-3 text-[11px] leading-relaxed text-kp-muted">
					{content.qrisModal.scopeNote}
				</p>
			</div>
		</div>
	);
}
