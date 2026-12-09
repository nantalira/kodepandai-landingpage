import { idContent } from "~/content/id";
import { buildJsonLdGraph } from "~/lib/seo";

export function meta() {
	return [
		{ title: idContent.seo.homeTitle },
		{ name: "description", content: idContent.seo.homeDescription },
	];
}

export default function HomePage() {
	const jsonLd = buildJsonLdGraph();

	return (
		<main className="mx-auto max-w-5xl px-6 py-20">
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: Static JSON-LD structured data
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<h1 className="font-display text-4xl font-bold tracking-tight">
				{idContent.hero.titleLead}{" "}
				<span className="text-kp-lime">{idContent.hero.titleAccent}</span>
			</h1>
			<p className="mt-4 text-kp-secondary">{idContent.hero.subtitle}</p>
		</main>
	);
}
