import { LegalLayout } from "~/components/LegalLayout";
import { idContent } from "~/content/id";
import { useAppState } from "~/context/app-state";
import { buildRouteMeta } from "~/lib/seo";

export function meta() {
	return buildRouteMeta({
		title: idContent.seo.privacyTitle,
		description: idContent.legal.privacy.subtitle,
		path: "/privacy",
	});
}

export default function PrivacyPage() {
	const { content } = useAppState();
	return <LegalLayout page={content.legal.privacy} />;
}
