import type { ReactNode } from 'react';
import { TimelineEmptyState } from '@/components/timeline-empty-state';
import { TimelineError } from '@/components/timeline-error';
import { TimelineHeader } from '@/components/timeline-header';
import { TimelineList } from '@/components/timeline-list';
import { TimelineLoading } from '@/components/timeline-loading';
import { TimelineToolbar } from '@/components/timeline-toolbar';
import { useModelDataset } from '@/hooks/use-model-dataset';
import { useModelTimeline } from '@/hooks/use-model-timeline';
import type { ModelDatasetMeta } from '@/types/epoch-model';

interface TimelinePageProps {
	meta: ModelDatasetMeta;
}

export function TimelinePage({ meta }: TimelinePageProps): ReactNode {
	const { status, models, reload } = useModelDataset();
	const timeline = useModelTimeline(models);

	return (
		<>
			<TimelineHeader meta={meta} />

			{status === 'loading' ? <TimelineLoading /> : null}

			{status === 'error' ? <TimelineError onRetry={reload} /> : null}

			{status === 'ready' ? (
				<>
					<TimelineToolbar
						filters={timeline.filters}
						availableYears={timeline.availableYears}
						isFiltering={timeline.isFiltering}
						onChange={timeline.updateFilters}
						onReset={timeline.resetFilters}
					/>

					{timeline.filteredCount === 0 ? (
						<TimelineEmptyState onReset={timeline.resetFilters} />
					) : (
						<TimelineList
							groups={timeline.groups}
							filteredCount={timeline.filteredCount}
							totalCount={timeline.totalCount}
							visibleCount={timeline.visibleCount}
							hasMore={timeline.hasMore}
							autoLoad={!timeline.isNarrowed}
							onLoadMore={timeline.loadMore}
						/>
					)}
				</>
			) : null}
		</>
	);
}
