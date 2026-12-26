import type { ReactNode } from 'react';
import { TimelineModelRow } from '@/components/timeline-model-row';
import type { TimelineGroup } from '@/types/timeline';

interface TimelineDayGroupProps {
	group: TimelineGroup;
}

export function TimelineDayGroup({ group }: TimelineDayGroupProps): ReactNode {
	const headingId = `timeline-${group.key}`;

	return (
		<section
			aria-labelledby={headingId}
			className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-x-6"
		>
			<div className="border-border relative border-r pr-3">
				<h2
					id={headingId}
					className="font-mono text-[11px] font-normal tracking-[0.06em] uppercase"
				>
					<span className="text-foreground block">{group.monthDayLabel}</span>
					<span className="text-muted-foreground mt-0.5 block">{group.year}</span>
				</h2>
				<span className="bg-foreground absolute top-1.5 -right-1 size-2" aria-hidden="true" />
			</div>

			<ul className="divide-border divide-y pb-8">
				{group.models.map((model) => (
					<TimelineModelRow key={model.id} model={model} />
				))}
			</ul>
		</section>
	);
}
