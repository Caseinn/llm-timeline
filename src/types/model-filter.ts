import type { ModelAccess } from '@/types/epoch-model';

/**
 * Modality filter option.
 */
export type ModalityFilter = 'all' | 'text' | 'multimodal';

/**
 * Accessibility filter option.
 */
export type AccessFilter = 'all' | Exclude<ModelAccess, 'unknown'>;

/**
 * Sort direction for the timeline.
 */
export type SortOrder = 'newest' | 'oldest';

/**
 * Complete client-side filter state for the timeline.
 */
export interface TimelineFilterState {
	query: string;
	modality: ModalityFilter;
	access: AccessFilter;
	year: string;
	sort: SortOrder;
}
