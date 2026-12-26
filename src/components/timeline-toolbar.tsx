import type { ReactNode } from 'react';
import { ArrowCounterClockwise, MagnifyingGlass, X } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { pageContainer } from '@/lib/layout';
import type {
	AccessFilter,
	ModalityFilter,
	SortOrder,
	TimelineFilterState,
} from '@/types/model-filter';

interface FilterSelectProps<Value extends string> {
	label: string;
	value: Value;
	options: { value: Value; label: string }[];
	onChange: (value: Value) => void;
}

function FilterSelect<Value extends string>({
	label,
	value,
	options,
	onChange,
}: FilterSelectProps<Value>): ReactNode {
	return (
		<Select
			value={value}
			items={options}
			onValueChange={(nextValue) => {
				if (nextValue !== null) {
					onChange(nextValue as Value);
				}
			}}
		>
			<SelectTrigger
				aria-label={label}
				className="border-border bg-background dark:bg-background h-8 w-36 min-w-0 shrink-0 cursor-pointer px-2.5 text-[13px]"
			>
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="p-1">
				{options.map((option) => (
					<SelectItem key={option.value} value={option.value}>
						{option.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}

interface TimelineToolbarProps {
	filters: TimelineFilterState;
	availableYears: string[];
	isFiltering: boolean;
	onChange: (patch: Partial<TimelineFilterState>) => void;
	onReset: () => void;
}

const YEAR_SORT_OPTIONS: { value: SortOrder; label: string }[] = [
	{ value: 'newest', label: 'Newest First' },
	{ value: 'oldest', label: 'Oldest First' },
];

const ACCESS_OPTIONS: { value: AccessFilter; label: string }[] = [
	{ value: 'all', label: 'All Access' },
	{ value: 'open', label: 'Open Weights' },
	{ value: 'api', label: 'API / Hosted' },
	{ value: 'unreleased', label: 'Unreleased' },
];

const MODALITY_OPTIONS: { value: ModalityFilter; label: string }[] = [
	{ value: 'all', label: 'All Modalities' },
	{ value: 'text', label: 'Text Only' },
	{ value: 'multimodal', label: 'Multimodal' },
];

export function TimelineToolbar({
	filters,
	availableYears,
	isFiltering,
	onChange,
	onReset,
}: TimelineToolbarProps): ReactNode {
	const yearOptions = [
		{ value: 'all', label: 'All Years' },
		...availableYears.map((year) => ({ value: year, label: year })),
	];

	return (
		<div className="border-border bg-background sticky top-[52px] z-40 border-b">
			<div className={`${pageContainer} flex flex-col gap-2.5 py-3`}>
				<div className="relative">
					<MagnifyingGlass
						className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2"
						aria-hidden="true"
					/>
					<Input
						type="search"
						value={filters.query}
						onChange={(event) => onChange({ query: event.target.value })}
						placeholder="Search Models, Organizations, Tasks…"
						aria-label="Search Models"
						className="border-border bg-background placeholder:text-muted-foreground dark:bg-background h-9 pr-8 pl-8 text-[13px] md:text-[13px]"
					/>
					{filters.query.length > 0 ? (
						<Button
							variant="ghost"
							size="icon-sm"
							type="button"
							aria-label="Clear Search"
							onClick={() => onChange({ query: '' })}
							className="absolute top-1/2 right-0.5 -translate-y-1/2 hover:bg-transparent"
						>
							<X className="size-3.5" weight="bold" />
						</Button>
					) : null}
				</div>

				<div className="-mx-1 overflow-x-auto px-1 pb-0.5">
					<div className="flex w-max items-center gap-2">
						<FilterSelect
							label="Year"
							value={filters.year}
							options={yearOptions}
							onChange={(value) => onChange({ year: value })}
						/>
						<FilterSelect
							label="Access"
							value={filters.access}
							options={ACCESS_OPTIONS}
							onChange={(value) => onChange({ access: value })}
						/>
						<FilterSelect
							label="Modality"
							value={filters.modality}
							options={MODALITY_OPTIONS}
							onChange={(value) => onChange({ modality: value })}
						/>
						<FilterSelect
							label="Sort Order"
							value={filters.sort}
							options={YEAR_SORT_OPTIONS}
							onChange={(value) => onChange({ sort: value })}
						/>

						{isFiltering ? (
							<Button
								variant="ghost"
								size="sm"
								type="button"
								onClick={onReset}
								className="text-muted-foreground hover:text-foreground h-8 shrink-0 px-2 text-[13px] hover:bg-transparent"
							>
								<ArrowCounterClockwise className="size-3.5" aria-hidden="true" />
								Reset
							</Button>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
}
