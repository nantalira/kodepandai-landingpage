import { LegalLayout } from "~/components/LegalLayout";
import { idContent } from "~/content/id";
import { useAppState } from "~/context/app-state";

export function meta() {
	return [{ title: idContent.seo.termsTitle }];
}

export default function TermsPage() {
	const { content } = useAppState();
	return <LegalLayout page={content.legal.terms} />;
}
