import type { Config } from "@react-router/dev/config";

export default {
	appDirectory: "src",
	ssr: false,
	prerender: ["/", "/privacy", "/terms", "/refund"],
} satisfies Config;
