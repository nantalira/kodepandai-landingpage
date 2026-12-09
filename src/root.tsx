import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { AppStateProvider } from "~/context/app-state";
import "./index.css";

const ANTI_FOUC_SCRIPT = `(() => {
  try {
    const pref = localStorage.getItem("kp-theme") || "system";
    const dark = pref === "dark" || (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  } catch {}
})();`;

export function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang="id" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
				<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: Anti-FOUC theme initialization before first paint */}
				<script dangerouslySetInnerHTML={{ __html: ANTI_FOUC_SCRIPT }} />
				<Meta />
				<Links />
			</head>
			<body className="min-h-screen bg-kp-canvas text-kp-text antialiased selection:bg-kp-lime selection:text-kp-lime-fg">
				<AppStateProvider>{children}</AppStateProvider>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function Root() {
	return <Outlet />;
}
