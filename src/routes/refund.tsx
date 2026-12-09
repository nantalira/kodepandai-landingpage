import { idContent } from "~/content/id";

export function meta() {
	return [{ title: idContent.seo.refundTitle }];
}

export default function RefundPage() {
	return (
		<main className="mx-auto max-w-3xl px-6 py-20">
			<h1 className="font-display text-3xl font-bold">{idContent.legal.refundHeading}</h1>
		</main>
	);
}
