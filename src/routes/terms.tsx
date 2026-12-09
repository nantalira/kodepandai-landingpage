import { idContent } from "~/content/id";

export function meta() {
	return [{ title: idContent.seo.termsTitle }];
}

export default function TermsPage() {
	return (
		<main className="mx-auto max-w-3xl px-6 py-20">
			<h1 className="font-display text-3xl font-bold">{idContent.legal.termsHeading}</h1>
		</main>
	);
}
