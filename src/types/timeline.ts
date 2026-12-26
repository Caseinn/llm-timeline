import type { LlmModel } from '@/types/epoch-model';

/**
 * Daily timeline bucket containing models in display order.
 */
export interface TimelineGroup {
	key: string;
	date: string;
	year: number;
	month: number;
	day: number;
	monthDayLabel: string;
	models: LlmModel[];
}
