export type Locale = "id" | "en";

export interface LegalSection {
	readonly id: string;
	readonly title: string;
	readonly body: readonly string[];
}

export interface LegalPageContent {
	readonly routeBadge: string;
	readonly backHome: string;
	readonly heading: string;
	readonly subtitle: string;
	readonly tocTitle: string;
	readonly calloutTitle?: string;
	readonly calloutBody?: string;
	readonly exceptions?: readonly string[];
	readonly sections: readonly LegalSection[];
}

export interface ContentDictionary {
	readonly locale: Locale;
	readonly seo: {
		readonly homeTitle: string;
		readonly homeDescription: string;
		readonly privacyTitle: string;
		readonly termsTitle: string;
		readonly refundTitle: string;
	};
	readonly nav: {
		readonly products: string;
		readonly principles: string;
		readonly verification: string;
		readonly legal: string;
		readonly github: string;
		readonly copyEmail: string;
		readonly copiedEmail: string;
		readonly themeSystem: string;
		readonly themeDark: string;
		readonly themeLight: string;
		readonly menuOpen: string;
		readonly menuClose: string;
	};
	readonly hero: {
		readonly eyebrow: string;
		readonly titleLead: "Clever code.";
		readonly titleAccent: "Easier days.";
		readonly subtitle: string;
		readonly primaryCta: string;
		readonly secondaryCta: string;
	};
	readonly bento: {
		readonly sanitaxBadge: string;
		readonly sanitaxTagline: string;
		readonly sanitaxCta: string;
		readonly sanitaxPreviewLabel: string;
		readonly sanitaxPreviewValue: string;
		readonly paymentsEyebrow: string;
		readonly paymentsTitle: string;
		readonly paymentsSubtitle: string;
		readonly paymentsTrigger: string;
		readonly ossEyebrow: string;
		readonly ossTitle: string;
		readonly ossSubtitle: string;
		readonly ossCta: string;
	};
	readonly principles: {
		readonly eyebrow: string;
		readonly heading: string;
		readonly items: readonly {
			readonly index: string;
			readonly title: string;
			readonly description: string;
		}[];
	};
	readonly lab: {
		readonly eyebrow: string;
		readonly heading: string;
		readonly subtitle: string;
		readonly githubLink: string;
		readonly cards: readonly {
			readonly badge: string;
			readonly status: "beta" | "upcoming";
			readonly title: string;
			readonly domain: string;
			readonly description: string;
			readonly footer: string;
		}[];
	};
	readonly verification: {
		readonly eyebrow: string;
		readonly heading: string;
		readonly description: string;
		readonly qrisButton: string;
		readonly copyEmailButton: string;
		readonly copiedLabel: string;
		readonly domainsTitle: string;
		readonly domains: readonly {
			readonly domain: string;
			readonly note: string;
		}[];
		readonly notice: string;
	};
	readonly support: {
		readonly eyebrow: string;
		readonly heading: string;
		readonly subtitle: string;
		readonly nameLabel: string;
		readonly namePlaceholder: string;
		readonly emailLabel: string;
		readonly emailPlaceholder: string;
		readonly topicLabel: string;
		readonly topics: readonly {
			readonly value:
				| "billing_verification"
				| "sanitax_support"
				| "privacy_request"
				| "security_other";
			readonly label: string;
		}[];
		readonly messageLabel: string;
		readonly messagePlaceholder: string;
		readonly turnstileNotice: string;
		readonly submitIdle: string;
		readonly submitBusy: string;
		readonly errorValidation: string;
		readonly errorFallback: string;
		readonly successBadge: string;
		readonly successHeading: string;
		readonly successDescription: string;
		readonly successRefLabel: string;
		readonly successEtaLabel: string;
		readonly successEtaValue: string;
		readonly sendAnother: string;
	};
	readonly qrisModal: {
		readonly title: string;
		readonly subtitle: string;
		readonly merchantName: string;
		readonly acquirerLabel: string;
		readonly scopeNote: string;
		readonly closeLabel: string;
	};
	readonly footer: {
		readonly tagline: string;
		readonly location: string;
		readonly columns: readonly {
			readonly heading: string;
			readonly links: readonly {
				readonly label: string;
				readonly href: string;
				readonly external?: boolean;
			}[];
		}[];
		readonly copyright: string;
	};
	readonly legal: {
		readonly privacyHeading: string;
		readonly termsHeading: string;
		readonly refundHeading: string;
		readonly privacy: LegalPageContent;
		readonly terms: LegalPageContent;
		readonly refund: LegalPageContent;
	};
}
