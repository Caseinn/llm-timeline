import type { ReactNode } from 'react';
import { pageContainer } from '@/lib/layout';
import { Skeleton } from '@/components/ui/skeleton';

const SKELETON_GROUPS = [0, 1, 2];
const SKELETON_ROWS = [0, 1, 2, 3];

export function TimelineLoading(): ReactNode {
	return (
		<div className={pageContainer} aria-busy="true" aria-label="Loading models">
			<div className="border-border border-b py-4">
				<Skeleton className="h-3 w-40" />
			</div>

			<div className="mt-8 space-y-10" aria-hidden="true">
				{SKELETON_GROUPS.map((groupIndex) => (
					<div
						key={groupIndex}
						className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-x-6"
					>
						<div className="border-border border-r pr-3">
							<Skeleton className="h-3 w-16" />
						</div>
						<div>
							{SKELETON_ROWS.map((rowIndex) => (
								<div
									key={rowIndex}
									className="border-border flex items-center justify-between border-b py-3"
								>
									<Skeleton className="h-4 w-2/3 max-w-[240px]" />
									<Skeleton className="hidden h-3 w-24 sm:block" />
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
