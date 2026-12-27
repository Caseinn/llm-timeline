import type { ModelDatasetMeta } from '@/types/epoch-model';
import { buildAbsoluteUrl } from './seo';
import {
	siteAuthor,
	siteAuthorUrl,
	siteDescription,
	siteHandle,
	siteInstagramHandle,
	siteInstagramUrl,
	siteLinkedinHandle,
	siteLinkedinUrl,
	siteName,
	sourceAttribution,
	sourceDataUrl,
} from './site';

/**
 * Builds the llms.txt markdown document describing the timeline for AI agents.
 *
 * @param origin - Absolute site origin.
 * @param meta - Build-time dataset metadata.
 * @returns Markdown body following the llms.txt proposal.
 */
export function buildLlmsTxt(origin: string, meta: ModelDatasetMeta): string {
	const lines = [
		`# ${siteName}`,
		'',
		`> ${siteDescription}`,
		'',
		'## Overview',
		'',
		`- ${siteName} is a free, LLM-only timeline by ${siteAuthor} (${siteHandle}) that lists language and multimodal models released since 2018.`,
		`- It currently tracks ${meta.count.toLocaleString('en-US')} models sourced from ${meta.source} (${meta.sourceUrl}) under CC BY 4.0.`,
		'- Each entry shows the model name, organization, release date, domain, tasks, and accessibility when available.',
		'- The timeline starts in 2018 with BERT and GPT-1. It excludes earlier or dedicated non-generative tools such as word2vec, n-grams, and embedding or retrieval-only models. Some entries are historical language models or models that also list embedding, classification, part-of-speech, or multimodal tasks.',
		'- Filters cover search, year, access (open weights, API/hosted, unreleased), modality (text only or multimodal), and sort order.',
		'- The site updates automatically once a day when Epoch AI publishes new data.',
		'',
		'## Pages',
		'',
		`- [Timeline](${buildAbsoluteUrl(origin, '/')}): LLM-only timeline of language and multimodal models released since 2018, grouped by day with search and filters.`,
		`- [About](${buildAbsoluteUrl(origin, '/about')}): Filter rules, data source, update cadence, and frequently asked questions.`,
		'',
		'## Data',
		'',
		`- Source: ${sourceAttribution} (${sourceDataUrl}), licensed under CC BY 4.0.`,
		'- Dataset endpoint: `/data/models.json`, containing build-time metadata and a sorted list of models.',
		'- Data fields: `id`, `name`, `organization`, `date`, `year`, `month`, `domain`, `tasks`, `isMultimodal`, `access`, and `link`.',
		'- Filter: rows must be from 2018 or later, belong to the Language domain, and not be named as dedicated embedding or retrieval models. Accepts generative, code, and reasoning tasks, or Language-only rows without a task list; accepted models may also list auxiliary embedding, classification, or part-of-speech tasks.',
		'- Access normalization: `open` for open weights, `api` for API, hosted, or limited access, `unreleased` for unreleased models, and `unknown` otherwise.',
		'',
		'## FAQ',
		'',
		'- What is LLM Timeline? An open timeline of language and multimodal models released since 2018, sourced from Epoch AI.',
		'- Where does the data come from? Epoch AI\'s public "Data on AI models" collection, reused under CC BY 4.0 with attribution.',
		'- How often is the timeline updated? An automatic job checks Epoch AI daily and rebuilds the site when new models pass the filter.',
		'- Why do some models have no external link? Epoch AI does not always have a public announcement or paper for a model.',
		'- Who built LLM Timeline? Dito Rifki Irawan, online as Caseinn (GitHub: https://github.com/Caseinn).',
		'',
		'## Author',
		'',
		`- Built by ${siteAuthor}, online as ${siteHandle} (GitHub: ${siteAuthorUrl}).`,
		`- Instagram: ${siteInstagramUrl} (${siteInstagramHandle}).`,
		`- LinkedIn: ${siteLinkedinUrl} (${siteLinkedinHandle}).`,
		'- The About and 404 pages include footer links to these social profiles.',
		'',
		'## Optional',
		'',
		`- [Sitemap](${buildAbsoluteUrl(origin, '/sitemap-index.xml')})`,
		`- [Robots](${buildAbsoluteUrl(origin, '/robots.txt')})`,
		'',
	];

	return lines.join('\n');
}
