import { LegalLayout } from "~/components/LegalLayout";
import { idContent } from "~/content/id";
import { useAppState } from "~/context/app-state";
import { buildRouteMeta } from "~/lib/seo";

export function meta() {
	return buildRouteMeta({
		title: idContent.seo.termsTitle,
		description: idContent.legal.terms.subtitle,
		path: "/terms",
	});
}

export default function TermsPage() {
	const { content } = useAppState();
	return <LegalLayout page={content.legal.terms} />;
}
