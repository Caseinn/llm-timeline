import type { ReactNode } from 'react';
import { pageContainer } from '@/lib/layout';
import { formatCount } from '@/lib/model-format';
import type { ModelDatasetMeta } from '@/types/epoch-model';

interface TimelineHeaderProps {
	meta: ModelDatasetMeta;
}

export function TimelineHeader({ meta }: TimelineHeaderProps): ReactNode {
	return (
		<section id="timeline-header" aria-labelledby="timeline-heading">
			<div className={`${pageContainer} pt-12`}>
				<h1
					id="timeline-heading"
					className="text-foreground font-mono text-[22px] leading-[1.3] font-normal tracking-[-0.03em] text-balance"
				>
					LLM Timeline
				</h1>
				<p className="text-muted-foreground mt-2 text-[15px] leading-[1.6]">
					Language and multimodal models released since 2018, grouped by day. Click a model to open
					its announcement or paper.
				</p>
				<p className="text-muted-foreground mt-3 font-mono text-xs">
					{formatCount(meta.count)} models · {meta.source}
				</p>
			</div>
		</section>
	);
}
