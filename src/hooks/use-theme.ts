import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import {
	DEFAULT_THEME,
	getNextTheme,
	getRevealRadius,
	isTheme,
	THEME_COLORS,
	THEME_STORAGE_KEY,
} from '@/lib/theme';
import type { Theme, ThemeOrigin } from '@/types/theme';

interface ViewTransitionDocument extends Document {
	startViewTransition?: (update: () => void) => { finished: Promise<void> };
}

interface UseThemeResult {
	theme: Theme;
	toggleTheme: (origin?: ThemeOrigin) => void;
}

function readTheme(): Theme {
	try {
		const stored = localStorage.getItem(THEME_STORAGE_KEY);
		return isTheme(stored) ? stored : DEFAULT_THEME;
	} catch (error) {
		void error;
		return DEFAULT_THEME;
	}
}

function applyTheme(theme: Theme): void {
	const root = document.documentElement;
	root.classList.toggle('dark', theme === 'dark');
	root.style.setProperty('color-scheme', theme);
	document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

function persistTheme(theme: Theme): void {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch (error) {
		void error;
	}
}

/**
 * Manages the active color theme, persistence, and switch animation.
 *
 * @returns The current theme and a toggle action accepting a click origin.
 */
export function useTheme(): UseThemeResult {
	const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);

	useEffect(() => {
		const initialTheme = readTheme();
		setTheme(initialTheme);
		applyTheme(initialTheme);
	}, []);

	const toggleTheme = useCallback(
		(origin?: ThemeOrigin) => {
			const nextTheme = getNextTheme(theme);
			const root = document.documentElement;
			const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			const viewTransitionDocument = document as ViewTransitionDocument;

			if (!viewTransitionDocument.startViewTransition || reduceMotion) {
				if (!reduceMotion) {
					root.classList.add('theme-transition');
					window.setTimeout(() => root.classList.remove('theme-transition'), 450);
				}
				applyTheme(nextTheme);
				persistTheme(nextTheme);
				setTheme(nextTheme);
				return;
			}

			if (origin) {
				const radius = getRevealRadius(origin, window.innerWidth, window.innerHeight);
				root.style.setProperty('--theme-x', `${origin.x}px`);
				root.style.setProperty('--theme-y', `${origin.y}px`);
				root.style.setProperty('--theme-radius', `${radius}px`);
			}

			root.classList.add('theme-switching');
			root.style.setProperty('--theme-transition-duration', '500ms');
			const transition = viewTransitionDocument.startViewTransition(() => {
				flushSync(() => {
					applyTheme(nextTheme);
					persistTheme(nextTheme);
					setTheme(nextTheme);
				});
			});
			transition.finished.finally(() => {
				root.classList.remove('theme-switching');
				root.style.removeProperty('--theme-transition-duration');
			});
		},
		[theme],
	);

	return { theme, toggleTheme };
}
