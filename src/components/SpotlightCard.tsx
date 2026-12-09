import { type MouseEvent, type ReactNode, useState } from "react";

interface SpotlightCardProps {
	readonly children: ReactNode;
	readonly className?: string;
	readonly featured?: boolean;
}

export function SpotlightCard({ children, className = "", featured = false }: SpotlightCardProps) {
	const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

	const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
		const rect = event.currentTarget.getBoundingClientRect();
		setCoords({
			x: event.clientX - rect.left,
			y: event.clientY - rect.top,
		});
	};

	const handleMouseLeave = () => {
		setCoords(null);
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: Decorative pointer spotlight effect
		<div
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			className={`relative overflow-hidden rounded-2xl border bg-kp-card transition-colors ${
				featured
					? "border-kp-border-strong ring-1 ring-kp-lime/25"
					: "border-kp-border hover:border-kp-border-strong"
			} ${className}`}
		>
			{coords ? (
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -inset-px opacity-100 transition-opacity duration-300"
					style={{
						background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(200, 245, 60, 0.10), transparent 70%)`,
					}}
				/>
			) : null}
			{featured ? (
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-kp-lime/70 to-transparent"
				/>
			) : null}
			<div className="relative z-10 h-full">{children}</div>
		</div>
	);
}
