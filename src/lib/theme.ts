import type { Theme, ThemeOrigin } from '@/types/theme';

/**
 * Storage key used to persist the selected theme.
 */
export const THEME_STORAGE_KEY = 'theme';

/**
 * Theme shown when no preference has been saved.
 */
export const DEFAULT_THEME: Theme = 'light';

/**
 * Browser theme-color metadata for each theme.
 */
export const THEME_COLORS: Record<Theme, string> = {
	light: '#ffffff',
	dark: '#0a0a0a',
};

/**
 * Checks whether a stored value is a supported theme.
 *
 * @param value - Value read from storage.
 * @returns Whether the value is a theme name.
 */
export function isTheme(value: string | null): value is Theme {
	return value === 'light' || value === 'dark';
}

/**
 * Builds the head script that applies the saved theme before first paint.
 *
 * @returns Inline JavaScript source for the theme bootstrap.
 */
export function buildThemeBootstrapScript(): string {
	return `try {
	const applyTheme = () => {
		const isDark = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) === 'dark';
		document.documentElement.classList.toggle('dark', isDark);
		document.documentElement.style.setProperty('color-scheme', isDark ? 'dark' : 'light');
	};
	applyTheme();
	document.addEventListener('astro:after-swap', applyTheme);
} catch (error) {
	void error;
}`;
}

/**
 * Returns the opposite theme.
 *
 * @param theme - Current theme.
 * @returns The next theme.
 */
export function getNextTheme(theme: Theme): Theme {
	return theme === 'dark' ? 'light' : 'dark';
}

/**
 * Calculates the reveal radius needed to cover the viewport from an origin point.
 *
 * @param origin - Reveal origin in viewport coordinates.
 * @param width - Viewport width in CSS pixels.
 * @param height - Viewport height in CSS pixels.
 * @returns Reveal radius in CSS pixels.
 */
export function getRevealRadius(origin: ThemeOrigin, width: number, height: number): number {
	const horizontal = Math.max(origin.x, width - origin.x);
	const vertical = Math.max(origin.y, height - origin.y);
	return Math.hypot(horizontal, vertical);
}
