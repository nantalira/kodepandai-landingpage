import { LegalLayout } from "~/components/LegalLayout";
import { idContent } from "~/content/id";
import { useAppState } from "~/context/app-state";
import { buildRouteMeta } from "~/lib/seo";

export function meta() {
	return buildRouteMeta({
		title: idContent.seo.refundTitle,
		description: idContent.legal.refund.subtitle,
		path: "/refund",
	});
}

export default function RefundPage() {
	const { content } = useAppState();
	return <LegalLayout page={content.legal.refund} />;
}
