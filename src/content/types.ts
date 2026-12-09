export type Locale = "id" | "en";

export interface ContentDictionary {
	readonly locale: Locale;
	readonly seo: {
		readonly homeTitle: string;
		readonly homeDescription: string;
		readonly privacyTitle: string;
		readonly termsTitle: string;
		readonly refundTitle: string;
	};
	readonly hero: {
		readonly eyebrow: string;
		readonly titleLead: "Clever code.";
		readonly titleAccent: "Easier days.";
		readonly subtitle: string;
		readonly primaryCta: string;
		readonly secondaryCta: string;
	};
	readonly nav: {
		readonly products: string;
		readonly principles: string;
		readonly contact: string;
		readonly privacy: string;
		readonly terms: string;
		readonly refund: string;
	};
	readonly legal: {
		readonly privacyHeading: string;
		readonly termsHeading: string;
		readonly refundHeading: string;
	};
}
