import { describe, expect, test } from 'bun:test';
import {
	DEFAULT_FILTER_STATE,
	filterAndSortModels,
	getAvailableYears,
	groupModelsByDay,
	hasActiveFilters,
	isNarrowedFilters,
} from '@/lib/model-filter';
import type { LlmModel } from '@/types/epoch-model';

function makeModel(overrides: Partial<LlmModel>): LlmModel {
	return {
		id: 'model',
		name: 'Model',
		organization: 'Org',
		date: '2024-04-12',
		year: 2024,
		month: 4,
		domain: ['Language'],
		tasks: ['Language modeling/generation'],
		isMultimodal: false,
		access: 'open',
		link: 'https://example.com',
		...overrides,
	};
}

const MODELS: LlmModel[] = [
	makeModel({
		id: 'chat-2024',
		name: 'Chat Model',
		organization: 'OpenAI',
		date: '2024-05-01',
		year: 2024,
		month: 5,
		tasks: ['Chat'],
		access: 'api',
		link: 'https://example.com/chat',
	}),
	makeModel({
		id: 'chat-2024-same-day',
		name: 'Another Chat Model',
		organization: 'OpenAI',
		date: '2024-05-01',
		year: 2024,
		month: 5,
		tasks: ['Chat'],
		access: 'api',
	}),
	makeModel({
		id: 'code-2023',
		name: 'Code Model',
		organization: 'Meta AI',
		date: '2023-11-02',
		year: 2023,
		month: 11,
		domain: ['Language', 'Multimodal'],
		isMultimodal: true,
		tasks: ['Code generation'],
		access: 'open',
	}),
	makeModel({
		id: 'reason-2022',
		name: 'Reasoning Model',
		organization: 'Anthropic',
		date: '2022-01-03',
		year: 2022,
		month: 1,
		tasks: ['Quantitative reasoning'],
		access: 'unreleased',
		link: '',
	}),
];

describe('filterAndSortModels', () => {
	test('returns newest models first by default', () => {
		expect(filterAndSortModels(MODELS, DEFAULT_FILTER_STATE).map((model) => model.id)).toEqual([
			'chat-2024-same-day',
			'chat-2024',
			'code-2023',
			'reason-2022',
		]);
	});

	test('filters by query, modality, access, and year', () => {
		expect(
			filterAndSortModels(MODELS, { ...DEFAULT_FILTER_STATE, query: 'anthropic' }).map(
				(model) => model.id,
			),
		).toEqual(['reason-2022']);
		expect(
			filterAndSortModels(MODELS, { ...DEFAULT_FILTER_STATE, modality: 'multimodal' }).map(
				(model) => model.id,
			),
		).toEqual(['code-2023']);
		expect(
			filterAndSortModels(MODELS, { ...DEFAULT_FILTER_STATE, access: 'api' }).map(
				(model) => model.id,
			),
		).toEqual(['chat-2024-same-day', 'chat-2024']);
		expect(
			filterAndSortModels(MODELS, { ...DEFAULT_FILTER_STATE, year: '2022' }).map(
				(model) => model.id,
			),
		).toEqual(['reason-2022']);
	});

	test('sorts oldest first when requested', () => {
		expect(
			filterAndSortModels(MODELS, { ...DEFAULT_FILTER_STATE, sort: 'oldest' }).map(
				(model) => model.id,
			),
		).toEqual(['reason-2022', 'code-2023', 'chat-2024-same-day', 'chat-2024']);
	});
});

describe('timeline helpers', () => {
	test('groups ordered models by day labels', () => {
		const groups = groupModelsByDay(filterAndSortModels(MODELS, DEFAULT_FILTER_STATE));
		expect(groups.map((group) => `${group.monthDayLabel}, ${group.year}`)).toEqual([
			'May 1, 2024',
			'Nov 2, 2023',
			'Jan 3, 2022',
		]);
		expect(groups[0]?.models.map((model) => model.id)).toEqual(['chat-2024-same-day', 'chat-2024']);
	});

	test('lists available years newest first', () => {
		expect(getAvailableYears(MODELS)).toEqual(['2024', '2023', '2022']);
	});

	test('detects active filters and narrowed state', () => {
		expect(hasActiveFilters(DEFAULT_FILTER_STATE)).toBe(false);
		expect(hasActiveFilters({ ...DEFAULT_FILTER_STATE, query: 'llama' })).toBe(true);
		expect(hasActiveFilters({ ...DEFAULT_FILTER_STATE, sort: 'oldest' })).toBe(true);
		expect(isNarrowedFilters({ ...DEFAULT_FILTER_STATE, sort: 'oldest' })).toBe(false);
		expect(isNarrowedFilters({ ...DEFAULT_FILTER_STATE, access: 'open' })).toBe(true);
	});
});
