import type { EpochModelRow, LlmModel, ModelAccess } from '@/types/epoch-model';

/**
 * Version of the Epoch LLM filter rules.
 */
export const EPOCH_FILTER_VERSION = 2;

const GENERATIVE_TASKS = [
	'language modeling',
	'chat',
	'language generation',
	'text autocompletion',
];
const CODE_TASKS = ['code generation', 'code autocompletion', 'coding'];
const REASONING_TASKS = [
	'reasoning',
	'constrained text output',
	'mathematical problem solving',
	'proof',
	'theorem',
];
const EMBEDDING_NAME_PATTERN =
	/embed|rerank|voyage|colbert|contriever|gte-|word2vec|glove|fasttext/i;

/**
 * Splits a comma-separated Epoch field into trimmed non-empty tokens.
 *
 * @param value - Raw field value.
 * @returns Trimmed token list.
 */
export function splitTokens(value: string | undefined): string[] {
	return (value ?? '')
		.split(',')
		.map((token) => token.trim())
		.filter((token) => token.length > 0);
}

/**
 * Extracts the publication year from an ISO date string.
 *
 * @param date - Publication date value.
 * @returns Four-digit year or null when absent.
 */
export function getPublicationYear(date: string | undefined): number | null {
	const match = /^(\d{4})/.exec((date ?? '').trim());
	return match ? Number(match[1]) : null;
}

/**
 * Checks whether a model name refers to an embedding or retrieval model.
 *
 * @param name - Model name.
 * @returns Whether the name matches embedding-only model families.
 */
export function isEmbeddingModelName(name: string): boolean {
	return EMBEDDING_NAME_PATTERN.test(name);
}

/**
 * Checks whether a task list contains a generative LLM task.
 *
 * @param tasks - Lowercase task string.
 * @returns Whether any accepted generative task is present.
 */
export function hasGenerativeTask(tasks: string): boolean {
	return GENERATIVE_TASKS.some((keyword) => tasks.includes(keyword));
}

/**
 * Checks whether a task list contains a code generation or coding task.
 *
 * @param tasks - Lowercase task string.
 * @returns Whether any accepted code task is present.
 */
export function hasCodeTask(tasks: string): boolean {
	return CODE_TASKS.some((keyword) => tasks.includes(keyword));
}

/**
 * Checks whether a task list contains a reasoning task.
 *
 * @param tasks - Lowercase task string.
 * @returns Whether any accepted reasoning task is present.
 */
export function hasReasoningTask(tasks: string): boolean {
	return REASONING_TASKS.some((keyword) => tasks.includes(keyword));
}

/**
 * Applies the LLM-only filter to an Epoch AI model row.
 *
 * @param row - Raw Epoch AI row.
 * @returns Whether the row belongs in the LLM timeline dataset.
 */
export function matchesLlmFilter(row: EpochModelRow): boolean {
	const date = (row['Publication date'] ?? '').trim();
	const year = getPublicationYear(date);
	const domain = splitTokens(row.Domain);
	const task = (row.Task ?? '').toLowerCase();
	const modelName = (row.Model ?? '').trim();

	if (year === null || year < 2018) {
		return false;
	}

	if (!domain.includes('Language')) {
		return false;
	}

	if (isEmbeddingModelName(modelName)) {
		return false;
	}

	if (task.trim().length === 0) {
		return domain.length === 1 && domain[0] === 'Language';
	}

	return hasGenerativeTask(task) || hasCodeTask(task) || hasReasoningTask(task);
}

/**
 * Normalizes an Epoch accessibility value into a filterable category.
 *
 * @param accessibility - Raw accessibility field.
 * @returns Normalized access category.
 */
export function normalizeAccess(accessibility: string | undefined): ModelAccess {
	const value = (accessibility ?? '').trim();

	if (value.startsWith('Open weights')) {
		return 'open';
	}

	if (value === 'API access' || value.startsWith('Hosted access') || value === 'Limited access') {
		return 'api';
	}

	if (value === 'Unreleased') {
		return 'unreleased';
	}

	return 'unknown';
}

/**
 * Extracts the first valid URL from a multi-link Epoch field.
 *
 * @param value - Raw Epoch link field.
 * @returns Normalized URL, or an empty string when none is present.
 */
export function extractPrimaryUrl(value: string | undefined): string {
	const match = (value ?? '').trim().match(/^https?:\/\/\S+/i);
	return match ? match[0].replace(/[),.;]+$/, '') : '';
}

/**
 * Builds a URL-safe slug from arbitrary text.
 *
 * @param value - Text to slugify.
 * @returns Lowercase kebab-case identifier.
 */
export function slugify(value: string): string {
	const normalized = value
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
	return normalized || 'model';
}

/**
 * Maps an accepted Epoch row to the compact timeline model shape.
 *
 * @param row - Accepted Epoch row.
 * @param usedIds - Set of identifiers already assigned.
 * @returns Normalized timeline model.
 */
export function toLlmModel(row: EpochModelRow, usedIds: Set<string>): LlmModel {
	const name = (row.Model ?? '').trim();
	const date = (row['Publication date'] ?? '').trim();
	const domain = splitTokens(row.Domain);
	const baseId = `${slugify(name)}-${date}`;
	let id = baseId;
	let suffix = 2;

	while (usedIds.has(id)) {
		id = `${baseId}-${suffix}`;
		suffix += 1;
	}

	usedIds.add(id);

	const rawLink = extractPrimaryUrl(row.Link);
	const organization = (row.Organization ?? '').trim().replace(/\s*,\s*/g, ', ');

	return {
		id,
		name,
		organization: organization || 'Unknown organization',
		date,
		year: Number(date.slice(0, 4)),
		month: Number(date.slice(5, 7)),
		domain,
		tasks: splitTokens(row.Task),
		isMultimodal: domain.length > 1,
		access: normalizeAccess(row['Model accessibility']),
		link: rawLink,
	};
}

/**
 * Filters, normalizes, and orders Epoch rows for the timeline dataset.
 *
 * @param rows - Raw Epoch CSV rows.
 * @returns Sorted LLM timeline models.
 */
export function filterEpochRows(rows: EpochModelRow[]): LlmModel[] {
	const usedIds = new Set<string>();
	const models = rows.filter(matchesLlmFilter).map((row) => toLlmModel(row, usedIds));

	return models.sort((left, right) => {
		if (left.date !== right.date) {
			return right.date.localeCompare(left.date);
		}
		return left.name.localeCompare(right.name);
	});
}
