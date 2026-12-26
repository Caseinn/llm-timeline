import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
	DEFAULT_FILTER_STATE,
	TIMELINE_GROUP_PAGE_SIZE,
	TIMELINE_INITIAL_GROUP_COUNT,
	countGroupedModels,
	filterAndSortModels,
	getAvailableYears,
	groupModelsByDay,
	hasActiveFilters,
	isNarrowedFilters,
} from '@/lib/model-filter';
import type { LlmModel } from '@/types/epoch-model';
import type { TimelineFilterState } from '@/types/model-filter';
import type { TimelineGroup } from '@/types/timeline';

/**
 * Timeline filtering, grouping, and pagination state.
 */
export interface UseModelTimelineResult {
	filters: TimelineFilterState;
	updateFilters: (patch: Partial<TimelineFilterState>) => void;
	resetFilters: () => void;
	availableYears: string[];
	groups: TimelineGroup[];
	filteredCount: number;
	totalCount: number;
	visibleCount: number;
	hasMore: boolean;
	isFiltering: boolean;
	isNarrowed: boolean;
	loadMore: () => void;
}

/**
 * Manages client-side filtering, daily grouping, and pagination state.
 *
 * @param models - Full model dataset.
 * @returns Filter state and visible timeline groups.
 */
export function useModelTimeline(models: LlmModel[]): UseModelTimelineResult {
	const [filters, setFilters] = useState<TimelineFilterState>(DEFAULT_FILTER_STATE);
	const [visibleGroupCount, setVisibleGroupCount] = useState(TIMELINE_INITIAL_GROUP_COUNT);
	const deferredQuery = useDeferredValue(filters.query);

	const effectiveFilters = useMemo<TimelineFilterState>(
		() => ({ ...filters, query: deferredQuery }),
		[filters, deferredQuery],
	);
	const filteredModels = useMemo(
		() => filterAndSortModels(models, effectiveFilters),
		[models, effectiveFilters],
	);
	const groups = useMemo(() => groupModelsByDay(filteredModels), [filteredModels]);
	const visibleGroups = useMemo(
		() => groups.slice(0, visibleGroupCount),
		[groups, visibleGroupCount],
	);
	const availableYears = useMemo(() => getAvailableYears(models), [models]);

	useEffect(() => {
		setVisibleGroupCount(TIMELINE_INITIAL_GROUP_COUNT);
	}, [deferredQuery, filters.modality, filters.access, filters.year, filters.sort]);

	const updateFilters = useCallback((patch: Partial<TimelineFilterState>) => {
		setFilters((current) => ({ ...current, ...patch }));
	}, []);

	const resetFilters = useCallback(() => {
		setFilters(DEFAULT_FILTER_STATE);
		setVisibleGroupCount(TIMELINE_INITIAL_GROUP_COUNT);
	}, []);

	const loadMore = useCallback(() => {
		setVisibleGroupCount((current) => current + TIMELINE_GROUP_PAGE_SIZE);
	}, []);

	return {
		filters,
		updateFilters,
		resetFilters,
		availableYears,
		groups: visibleGroups,
		filteredCount: filteredModels.length,
		totalCount: models.length,
		visibleCount: countGroupedModels(visibleGroups),
		hasMore: visibleGroupCount < groups.length,
		isFiltering: hasActiveFilters(filters),
		isNarrowed: isNarrowedFilters(filters),
		loadMore,
	};
}
