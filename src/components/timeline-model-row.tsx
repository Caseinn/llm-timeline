import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { ModelLogo } from '@/components/model-logo';
import type { LlmModel } from '@/types/epoch-model';

interface TimelineModelRowProps {
	model: LlmModel;
}

export function TimelineModelRow({ model }: TimelineModelRowProps): ReactNode {
	const content = (
		<>
			<span className="flex min-w-0 items-baseline gap-1.5">
				<ModelLogo modelName={model.name} organization={model.organization} />
				<span className="text-foreground decoration-muted-foreground/50 truncate text-[15px] leading-[1.5] font-medium underline-offset-[3px] group-hover:underline">
					{model.name}
				</span>
				{model.link ? (
					<ArrowUpRight
						className="text-muted-foreground size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						weight="bold"
						aria-hidden="true"
					/>
				) : null}
			</span>
			<span
				title={model.organization}
				className="text-muted-foreground max-w-full truncate text-[13px] leading-[1.5] sm:max-w-[45%] sm:shrink-0 sm:text-right"
			>
				{model.organization}
			</span>
		</>
	);

	return (
		<li>
			{model.link ? (
				<a
					href={model.link}
					target="_blank"
					rel="noopener noreferrer"
					className="group flex cursor-pointer flex-col gap-0.5 py-2.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
				>
					{content}
				</a>
			) : (
				<div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
					{content}
				</div>
			)}
		</li>
	);
}
