import { formatMonthDayLabel } from '@/lib/model-format';
import type { LlmModel } from '@/types/epoch-model';
import type { TimelineFilterState } from '@/types/model-filter';
import type { TimelineGroup } from '@/types/timeline';

/**
 * Initial timeline filter state.
 */
export const DEFAULT_FILTER_STATE: TimelineFilterState = {
	query: '',
	modality: 'all',
	access: 'all',
	year: 'all',
	sort: 'newest',
};

/**
 * Number of day groups rendered on the first timeline page.
 */
export const TIMELINE_INITIAL_GROUP_COUNT = 20;

/**
 * Number of day groups appended per explicit load-more page.
 */
export const TIMELINE_GROUP_PAGE_SIZE = 20;

function buildSearchText(model: LlmModel): string {
	return [model.name, model.organization, model.domain.join(' '), model.tasks.join(' ')]
		.join(' ')
		.toLowerCase();
}

/**
 * Filters and sorts timeline models using the active filter state.
 *
 * @param models - Full LLM dataset.
 * @param filters - Active search, facet, and sort values.
 * @returns Matching models in display order.
 */
export function filterAndSortModels(models: LlmModel[], filters: TimelineFilterState): LlmModel[] {
	const query = filters.query.trim().toLowerCase();

	const filtered = models.filter((model) => {
		if (query.length > 0 && !buildSearchText(model).includes(query)) {
			return false;
		}

		if (filters.modality === 'text' && model.isMultimodal) {
			return false;
		}

		if (filters.modality === 'multimodal' && !model.isMultimodal) {
			return false;
		}

		if (filters.access !== 'all' && model.access !== filters.access) {
			return false;
		}

		if (filters.year !== 'all' && String(model.year) !== filters.year) {
			return false;
		}

		return true;
	});

	return filtered.sort((left, right) => {
		const compare =
			filters.sort === 'newest'
				? right.date.localeCompare(left.date)
				: left.date.localeCompare(right.date);
		return compare !== 0 ? compare : left.name.localeCompare(right.name);
	});
}

/**
 * Groups ordered models into daily timeline buckets.
 *
 * @param models - Ordered model list.
 * @returns Day groups preserving model order.
 */
export function groupModelsByDay(models: LlmModel[]): TimelineGroup[] {
	const groups = new Map<string, TimelineGroup>();

	for (const model of models) {
		const existing = groups.get(model.date);

		if (existing) {
			existing.models.push(model);
			continue;
		}

		const day = Number(model.date.slice(8, 10));

		groups.set(model.date, {
			key: model.date,
			date: model.date,
			year: model.year,
			month: model.month,
			day,
			monthDayLabel: formatMonthDayLabel(model.year, model.month, day),
			models: [model],
		});
	}

	return Array.from(groups.values());
}

/**
 * Lists available release years for the year filter.
 *
 * @param models - Full LLM dataset.
 * @returns Year values ordered newest first.
 */
export function getAvailableYears(models: LlmModel[]): string[] {
	return Array.from(new Set(models.map((model) => model.year)))
		.sort((left, right) => right - left)
		.map(String);
}

/**
 * Checks whether any filter or sort differs from the defaults.
 *
 * @param filters - Active filter state.
 * @returns Whether a reset action is meaningful.
 */
export function hasActiveFilters(filters: TimelineFilterState): boolean {
	return (
		filters.query.trim().length > 0 ||
		filters.modality !== DEFAULT_FILTER_STATE.modality ||
		filters.access !== DEFAULT_FILTER_STATE.access ||
		filters.year !== DEFAULT_FILTER_STATE.year ||
		filters.sort !== DEFAULT_FILTER_STATE.sort
	);
}

/**
 * Checks whether search or a facet narrows the timeline, excluding sort order.
 *
 * @param filters - Active filter state.
 * @returns Whether explicit load-more pagination should be used.
 */
export function isNarrowedFilters(filters: TimelineFilterState): boolean {
	return (
		filters.query.trim().length > 0 ||
		filters.modality !== DEFAULT_FILTER_STATE.modality ||
		filters.access !== DEFAULT_FILTER_STATE.access ||
		filters.year !== DEFAULT_FILTER_STATE.year
	);
}

/**
 * Counts models inside a list of day groups.
 *
 * @param groups - Day groups to count.
 * @returns Total models in the groups.
 */
export function countGroupedModels(groups: TimelineGroup[]): number {
	return groups.reduce((total, group) => total + group.models.length, 0);
}
