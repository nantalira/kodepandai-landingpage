import { useState } from "react";
import { Footer } from "~/components/Footer";
import { HeroBentoGrid } from "~/components/HeroBentoGrid";
import { HeroSection } from "~/components/HeroSection";
import { InTheLabSection } from "~/components/InTheLabSection";
import { Navbar } from "~/components/Navbar";
import { QrisModal } from "~/components/QrisModal";
import { StudioPrinciplesSection } from "~/components/StudioPrinciplesSection";
import { VerificationSupportSection } from "~/components/VerificationSupportSection";
import { idContent } from "~/content/id";
import { buildJsonLdGraph, buildRouteMeta } from "~/lib/seo";

export function meta() {
	return buildRouteMeta({
		title: idContent.seo.homeTitle,
		description: idContent.seo.homeDescription,
		path: "/",
	});
}

export default function HomePage() {
	const [qrisOpen, setQrisOpen] = useState(false);
	const jsonLd = buildJsonLdGraph();

	return (
		<div className="flex min-h-screen flex-col bg-kp-canvas text-kp-text">
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: Static JSON-LD structured data
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<Navbar />
			<main className="flex-1">
				<HeroSection />
				<HeroBentoGrid onOpenQris={() => setQrisOpen(true)} />
				<StudioPrinciplesSection />
				<InTheLabSection />
				<VerificationSupportSection onOpenQris={() => setQrisOpen(true)} />
			</main>
			<Footer />
			<QrisModal open={qrisOpen} onClose={() => setQrisOpen(false)} />
		</div>
	);
}
