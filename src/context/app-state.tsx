import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import { enContent } from "~/content/en";
import { idContent } from "~/content/id";
import type { ContentDictionary, Locale } from "~/content/types";

export type ThemeMode = "system" | "light" | "dark";

interface AppStateContextValue {
	readonly theme: ThemeMode;
	readonly setTheme: (mode: ThemeMode) => void;
	readonly cycleTheme: () => void;
	readonly locale: Locale;
	readonly setLocale: (locale: Locale) => void;
	readonly toggleLocale: () => void;
	readonly content: ContentDictionary;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

const THEME_STORAGE_KEY = "kp-theme";
const LOCALE_STORAGE_KEY = "kp-locale";

export function buildSupportEmail(): string {
	return ["support", "kodepandai.com"].join("@");
}

function applyThemeToDocument(mode: ThemeMode): void {
	if (typeof document === "undefined" || typeof window === "undefined") {
		return;
	}
	const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
	const isDark = mode === "dark" || (mode === "system" && prefersDark);
	document.documentElement.classList.toggle("dark", isDark);
}

export function AppStateProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<ThemeMode>("system");
	const [locale, setLocaleState] = useState<Locale>("id");

	useEffect(() => {
		try {
			const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
			if (storedTheme === "system" || storedTheme === "light" || storedTheme === "dark") {
				setThemeState(storedTheme);
				applyThemeToDocument(storedTheme);
			}
			const storedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
			if (storedLocale === "id" || storedLocale === "en") {
				setLocaleState(storedLocale);
				document.documentElement.lang = storedLocale;
			}
		} catch {
			// Ignore storage errors in restricted environments
		}
	}, []);

	useEffect(() => {
		applyThemeToDocument(theme);
		if (typeof window === "undefined") {
			return;
		}
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = () => {
			if (theme === "system") {
				applyThemeToDocument("system");
			}
		};
		media.addEventListener("change", handleChange);
		return () => {
			media.removeEventListener("change", handleChange);
		};
	}, [theme]);

	const setTheme = useCallback((mode: ThemeMode) => {
		setThemeState(mode);
		applyThemeToDocument(mode);
		try {
			localStorage.setItem(THEME_STORAGE_KEY, mode);
		} catch {
			// Ignore storage errors
		}
	}, []);

	const cycleTheme = useCallback(() => {
		const order: readonly ThemeMode[] = ["system", "dark", "light"];
		const nextIndex = (order.indexOf(theme) + 1) % order.length;
		const nextMode = order[nextIndex] ?? "system";
		setTheme(nextMode);
	}, [theme, setTheme]);

	const setLocale = useCallback((nextLocale: Locale) => {
		setLocaleState(nextLocale);
		if (typeof document !== "undefined") {
			document.documentElement.lang = nextLocale;
		}
		try {
			localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
		} catch {
			// Ignore storage errors
		}
	}, []);

	const toggleLocale = useCallback(() => {
		setLocale(locale === "id" ? "en" : "id");
	}, [locale, setLocale]);

	const content = locale === "en" ? enContent : idContent;

	const value = useMemo<AppStateContextValue>(
		() => ({
			theme,
			setTheme,
			cycleTheme,
			locale,
			setLocale,
			toggleLocale,
			content,
		}),
		[theme, setTheme, cycleTheme, locale, setLocale, toggleLocale, content],
	);

	return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
	const ctx = useContext(AppStateContext);
	if (!ctx) {
		throw new Error("useAppState must be used within AppStateProvider");
	}
	return ctx;
}
