import { LegalLayout } from "~/components/LegalLayout";
import { idContent } from "~/content/id";
import { useAppState } from "~/context/app-state";

export function meta() {
	return [{ title: idContent.seo.refundTitle }];
}

export default function RefundPage() {
	const { content } = useAppState();
	return <LegalLayout page={content.legal.refund} />;
}
