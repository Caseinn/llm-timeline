import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { TimelineDayGroup } from '@/components/timeline-day-group';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import { pageContainer } from '@/lib/layout';
import { formatCount } from '@/lib/model-format';
import type { TimelineGroup } from '@/types/timeline';

interface TimelineListProps {
	groups: TimelineGroup[];
	filteredCount: number;
	totalCount: number;
	visibleCount: number;
	hasMore: boolean;
	autoLoad: boolean;
	onLoadMore: () => void;
}

export function TimelineList({
	groups,
	filteredCount,
	totalCount,
	visibleCount,
	hasMore,
	autoLoad,
	onLoadMore,
}: TimelineListProps): ReactNode {
	const sentinelRef = useInfiniteScroll(onLoadMore, hasMore && autoLoad);

	return (
		<section aria-label="Model timeline" className={`${pageContainer} pb-16`}>
			<div className="border-border text-muted-foreground flex items-baseline justify-between gap-4 border-b py-3 font-mono text-xs">
				<span>
					Showing {formatCount(visibleCount)} of {formatCount(filteredCount)} models
				</span>
				{filteredCount !== totalCount ? <span>{formatCount(totalCount)} total</span> : null}
			</div>

			<div className="mt-8">
				{groups.map((group) => (
					<TimelineDayGroup key={group.key} group={group} />
				))}
			</div>

			<div ref={sentinelRef} aria-hidden="true" className="h-10" />

			{hasMore ? (
				<div className="flex justify-center pt-2 pb-4">
					<Button
						variant="ghost"
						size="sm"
						type="button"
						onClick={onLoadMore}
						className="text-muted-foreground hover:text-foreground text-[13px] hover:bg-transparent"
					>
						Load More
					</Button>
				</div>
			) : (
				<p className="text-muted-foreground pt-2 text-center font-mono text-xs">End of timeline</p>
			)}
		</section>
	);
}
