import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse/sync';
import { EPOCH_FILTER_VERSION, filterEpochRows } from '../src/lib/epoch-filter';
import type { EpochModelRow, ModelDataset, ModelDatasetMeta } from '../src/types/epoch-model';

const SOURCE_URL = 'https://epoch.ai/data/all_ai_models.csv';
const SOURCE_PAGE_URL = 'https://epoch.ai/data/ai-models';
const OUTPUT_PATH = resolve(dirname(fileURLToPath(import.meta.url)), '../public/data/models.json');

function readOption(name: string): string | undefined {
	const index = process.argv.indexOf(name);
	return index >= 0 ? process.argv[index + 1] : undefined;
}

async function loadCsv(
	source: string,
	existingEtag: string | undefined,
): Promise<{ csv: string; etag: string } | null> {
	if (/^https?:\/\//i.test(source)) {
		const headers: Record<string, string> = {};
		if (existingEtag) {
			headers['If-None-Match'] = existingEtag;
		}

		const response = await fetch(source, { headers });
		if (response.status === 304) {
			return null;
		}
		if (!response.ok) {
			throw new Error(`Failed to download Epoch CSV: ${response.status} ${response.statusText}`);
		}
		return {
			csv: await response.text(),
			etag: response.headers.get('etag') ?? '',
		};
	}

	return {
		csv: await readFile(source, 'utf8'),
		etag: '',
	};
}

async function readExistingDataset(): Promise<ModelDataset | null> {
	try {
		const content = await readFile(OUTPUT_PATH, 'utf8');
		return JSON.parse(content) as ModelDataset;
	} catch (error) {
		void error;
		return null;
	}
}

async function main(): Promise<void> {
	const source = readOption('--source') ?? SOURCE_URL;
	const existing = await readExistingDataset();
	const result = await loadCsv(source, existing?.meta.sourceEtag);

	if (result === null) {
		console.log('Epoch CSV not modified; skipping.');
		return;
	}

	const { csv, etag } = result;
	const rows = parse(csv, {
		columns: true,
		bom: true,
		skip_empty_lines: true,
		relax_column_count: true,
	}) as unknown as EpochModelRow[];
	const models = filterEpochRows(rows);
	const contentHash = createHash('sha256').update(JSON.stringify(models)).digest('hex');

	console.log(`Epoch rows: ${rows.length}`);
	console.log(`LLM models: ${models.length}`);
	console.log(`Content hash: ${contentHash}`);

	if (existing && existing.meta.contentHash === contentHash) {
		console.log('No dataset changes; skipping write.');
		return;
	}

	const meta: ModelDatasetMeta = {
		source: 'Epoch AI',
		sourceUrl: SOURCE_PAGE_URL,
		sourceEtag: etag,
		count: models.length,
		filterVersion: EPOCH_FILTER_VERSION,
		contentHash,
	};
	const dataset: ModelDataset = { meta, models };

	await mkdir(dirname(OUTPUT_PATH), { recursive: true });
	await writeFile(OUTPUT_PATH, JSON.stringify(dataset), 'utf8');
	console.log(`Wrote ${OUTPUT_PATH}`);
}

await main();
