export function BrandMark({ className = "h-6 w-6" }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<rect
				x="1"
				y="1"
				width="22"
				height="22"
				rx="6"
				className="fill-kp-elevated stroke-kp-border-strong"
				strokeWidth="1.5"
			/>
			<path
				d="M8.5 7.5L5.5 12L8.5 16.5"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M15.5 7.5L18.5 12L15.5 16.5"
				className="stroke-kp-lime"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<circle cx="12" cy="12" r="1.5" className="fill-kp-lime" />
		</svg>
	);
}
