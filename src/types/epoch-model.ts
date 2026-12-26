/**
 * Access category normalized from Epoch AI accessibility values.
 */
export type ModelAccess = 'open' | 'api' | 'unreleased' | 'unknown';

/**
 * Compact LLM record rendered in the timeline.
 */
export interface LlmModel {
	id: string;
	name: string;
	organization: string;
	date: string;
	year: number;
	month: number;
	domain: string[];
	tasks: string[];
	isMultimodal: boolean;
	access: ModelAccess;
	link: string;
}

/**
 * Provenance and count metadata stored alongside the generated dataset.
 */
export interface ModelDatasetMeta {
	source: string;
	sourceUrl: string;
	sourceEtag: string;
	count: number;
	filterVersion: number;
	contentHash: string;
}

/**
 * Generated dataset payload consumed by the timeline client.
 */
export interface ModelDataset {
	meta: ModelDatasetMeta;
	models: LlmModel[];
}

/**
 * Raw Epoch AI CSV row fields used by the ingest filter.
 */
export interface EpochModelRow {
	Model?: string;
	Domain?: string;
	Task?: string;
	Organization?: string;
	Link?: string;
	'Publication date'?: string;
	'Model accessibility'?: string;
}
