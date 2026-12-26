/**
 * Color themes supported by the site.
 */
export type Theme = 'light' | 'dark';

/**
 * Viewport coordinates where a theme transition starts.
 */
export interface ThemeOrigin {
	x: number;
	y: number;
}
