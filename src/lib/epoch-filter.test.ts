import { describe, expect, test } from 'bun:test';
import {
	extractPrimaryUrl,
	filterEpochRows,
	matchesLlmFilter,
	normalizeAccess,
	splitTokens,
} from '@/lib/epoch-filter';
import type { EpochModelRow } from '@/types/epoch-model';

const BASE_ROW: EpochModelRow = {
	Model: 'Example Model',
	Domain: 'Language',
	Task: 'Language modeling/generation',
	Organization: 'Example Lab',
	Link: 'https://example.com/model',
	'Publication date': '2024-04-12',
	'Model accessibility': 'Open weights (unrestricted)',
};

describe('matchesLlmFilter', () => {
	test('accepts generative language models from 2018 onward', () => {
		expect(matchesLlmFilter(BASE_ROW)).toBe(true);
	});

	test('accepts multimodal and code models', () => {
		expect(
			matchesLlmFilter({
				...BASE_ROW,
				Domain: 'Language,Multimodal,Vision',
				Task: 'Language modeling/generation,Question answering',
			}),
		).toBe(true);
		expect(matchesLlmFilter({ ...BASE_ROW, Task: 'Code generation,Code autocompletion' })).toBe(
			true,
		);
	});

	test('accepts language-only rows with blank tasks', () => {
		expect(matchesLlmFilter({ ...BASE_ROW, Task: '' })).toBe(true);
		expect(matchesLlmFilter({ ...BASE_ROW, Domain: 'Vision,Language', Task: '' })).toBe(false);
	});

	test('rejects pre-2018 and non-language rows', () => {
		expect(matchesLlmFilter({ ...BASE_ROW, 'Publication date': '2017-12-31' })).toBe(false);
		expect(matchesLlmFilter({ ...BASE_ROW, Domain: 'Vision' })).toBe(false);
	});

	test('rejects embedding models and non-generative tasks', () => {
		expect(matchesLlmFilter({ ...BASE_ROW, Model: 'text-embedding-3-small' })).toBe(false);
		expect(matchesLlmFilter({ ...BASE_ROW, Task: 'Semantic embedding' })).toBe(false);
		expect(matchesLlmFilter({ ...BASE_ROW, Task: 'Translation' })).toBe(false);
	});
});

describe('normalization helpers', () => {
	test('splits and trims comma-separated tokens', () => {
		expect(splitTokens('Language, Multimodal, Vision')).toEqual([
			'Language',
			'Multimodal',
			'Vision',
		]);
	});

	test('extracts only the first URL from multi-link fields', () => {
		expect(
			extractPrimaryUrl('https://example.com/model \n\nhttps://huggingface.co/org/model'),
		).toBe('https://example.com/model');
		expect(extractPrimaryUrl('https://huggingface.co/org/model\nhttps://github.com/a/b')).toBe(
			'https://huggingface.co/org/model',
		);
		expect(extractPrimaryUrl('not a url')).toBe('');
	});

	test('normalizes accessibility categories', () => {
		expect(normalizeAccess('Open weights (non-commercial)')).toBe('open');
		expect(normalizeAccess('API access')).toBe('api');
		expect(normalizeAccess('Unreleased')).toBe('unreleased');
		expect(normalizeAccess('')).toBe('unknown');
	});

	test('filters, sorts, and assigns unique ids', () => {
		const rows: EpochModelRow[] = [
			{ ...BASE_ROW, Model: 'Older Model', 'Publication date': '2020-01-01' },
			{ ...BASE_ROW, Model: 'Newer Model', 'Publication date': '2024-01-01' },
			{
				...BASE_ROW,
				Model: 'Older Model',
				'Publication date': '2020-01-01',
				Organization: 'Other Lab',
			},
		];
		const models = filterEpochRows(rows);
		expect(models.map((model) => model.name)).toEqual([
			'Newer Model',
			'Older Model',
			'Older Model',
		]);
		expect(new Set(models.map((model) => model.id)).size).toBe(models.length);
	});
});
