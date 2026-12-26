import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { pageContainer } from '@/lib/layout';

interface TimelineErrorProps {
	onRetry: () => void;
}

export function TimelineError({ onRetry }: TimelineErrorProps): ReactNode {
	return (
		<div className={`${pageContainer} flex flex-col items-center gap-4 py-20 text-center`}>
			<p className="text-muted-foreground text-[15px]">Could not load the model dataset.</p>
			<Button variant="outline" size="sm" type="button" onClick={onRetry}>
				Try again
			</Button>
		</div>
	);
}
