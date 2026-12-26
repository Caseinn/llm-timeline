import type { ReactNode } from 'react';
import { Moon, Sun } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';

export function ThemeToggle(): ReactNode {
	const { theme, toggleTheme } = useTheme();
	const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

	return (
		<Button
			variant="ghost"
			size="icon"
			aria-label={label}
			title={label}
			onClick={(event) => {
				const rect = event.currentTarget.getBoundingClientRect();
				const hasPointer = event.clientX !== 0 || event.clientY !== 0;
				toggleTheme(
					hasPointer
						? { x: event.clientX, y: event.clientY }
						: {
								x: rect.left + rect.width / 2,
								y: rect.top + rect.height / 2,
							},
				);
			}}
			className="size-11 hover:bg-transparent md:-mr-2 md:size-8"
		>
			<Moon className="size-4 dark:hidden" weight="bold" />
			<Sun className="hidden size-4 dark:block" weight="bold" />
		</Button>
	);
}
