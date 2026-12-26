import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { pageContainer } from '@/lib/layout';

interface TimelineEmptyStateProps {
	onReset: () => void;
}

export function TimelineEmptyState({ onReset }: TimelineEmptyStateProps): ReactNode {
	return (
		<div className={`${pageContainer} flex flex-col items-center gap-4 py-20 text-center`}>
			<p className="text-muted-foreground text-[15px]">No models match these filters.</p>
			<Button variant="outline" size="sm" type="button" onClick={onReset}>
				Reset filters
			</Button>
		</div>
	);
}
