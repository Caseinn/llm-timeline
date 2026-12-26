import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { ModelDataset, ModelDatasetMeta } from '@/types/epoch-model';

/**
 * Reads build-time metadata from the generated timeline dataset.
 *
 * @returns Provenance metadata for the timeline page.
 */
export async function getTimelineMeta(): Promise<ModelDatasetMeta> {
	const datasetPath = resolve(process.cwd(), 'public', 'data', 'models.json');
	const content = await readFile(datasetPath, 'utf8');
	const dataset = JSON.parse(content) as ModelDataset;
	return dataset.meta;
}
