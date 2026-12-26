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
