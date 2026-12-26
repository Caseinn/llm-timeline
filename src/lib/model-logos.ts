import type { ModelLogoAsset } from '@/types/model-logo';

const MODEL_LOGO_RULES: { pattern: RegExp; slug: string }[] = [
	{ pattern: /claude/i, slug: 'claude' },
	{ pattern: /gemini/i, slug: 'gemini' },
	{ pattern: /gemma/i, slug: 'gemma' },
	{ pattern: /qwen/i, slug: 'qwen' },
	{ pattern: /deepseek/i, slug: 'deepseek' },
	{ pattern: /mistral|codestral|magistral|pixtral|devstral/i, slug: 'mistral' },
	{ pattern: /\bkimi\b/i, slug: 'kimi' },
	{ pattern: /chatglm|\bglm(?:-|\s)/i, slug: 'zai' },
	{ pattern: /\bgrok\b/i, slug: 'grok' },
	{ pattern: /doubao/i, slug: 'doubao' },
	{ pattern: /hunyuan/i, slug: 'hunyuan' },
	{ pattern: /baichuan/i, slug: 'baichuan' },
	{ pattern: /internlm/i, slug: 'internlm' },
	{ pattern: /^step(?:fun|-|\s)/i, slug: 'stepfun' },
	{ pattern: /\byi(?:-|\s|$)/i, slug: 'yi' },
];

const ORGANIZATION_LOGOS: Record<string, string> = {
	'01.AI': 'yi',
	'360 Security Technology': 'ai360',
	'AI21 Labs': 'ai21',
	Alibaba: 'alibaba',
	'Aleph Alpha': 'alephalpha',
	Amazon: 'aws',
	Anthropic: 'anthropic',
	'Ant Group': 'antgroup',
	Apple: 'apple',
	Baidu: 'baidu',
	Baichuan: 'baichuan',
	'Beijing Academy of Artificial Intelligence / BAAI': 'baai',
	ByteDance: 'bytedance',
	Cohere: 'cohere',
	Cursor: 'cursor',
	DeepMind: 'deepmind',
	DeepSeek: 'deepseek',
	'Facebook AI Research': 'meta',
	Google: 'google',
	'Google Brain': 'google',
	'Google DeepMind': 'deepmind',
	'Google Research': 'google',
	'Hugging Face': 'huggingface',
	Huawei: 'huawei',
	IBM: 'ibm',
	iFlytek: 'iflytekcloud',
	'Inception Labs': 'inception',
	'Inflection AI': 'inflection',
	'LG AI Research': 'lg',
	Meta: 'meta',
	'Meta AI': 'meta',
	Microsoft: 'microsoft',
	'Microsoft Research': 'microsoft',
	MiniMax: 'minimax',
	'Mistral AI': 'mistral',
	Moonshot: 'moonshot',
	'Nous Research': 'nousresearch',
	Nvidia: 'nvidia',
	OpenAI: 'openai',
	Perplexity: 'perplexity',
	'Reka AI': 'reka',
	'Stability AI': 'stability',
	StepFun: 'stepfun',
	'Technology Innovation Institute': 'tii',
	Tencent: 'tencent',
	Upstage: 'upstage',
	xAI: 'xai',
	'Xiaomi Corp': 'xiaomimimo',
	Yandex: 'yandex',
	'Z.ai (Zhipu AI)': 'zai',
};

const COLOR_LOGO_FILES: Record<string, string> = {
	ai360: 'ai360-color.svg',
	alibaba: 'alibaba-color.svg',
	antgroup: 'antgroup-color.svg',
	aws: 'aws-color.svg',
	baichuan: 'baichuan-color.svg',
	baidu: 'baidu-color.svg',
	bytedance: 'bytedance-color.svg',
	claude: 'claude-color.svg',
	cohere: 'cohere-color.svg',
	deepmind: 'deepmind-color.svg',
	deepseek: 'deepseek-color.svg',
	doubao: 'doubao-color.svg',
	gemini: 'gemini-color.svg',
	gemma: 'gemma-color.svg',
	google: 'google-color.svg',
	huggingface: 'huggingface-color.svg',
	huawei: 'huawei-color.svg',
	hunyuan: 'hunyuan-color.svg',
	iflytekcloud: 'iflytekcloud-color.svg',
	internlm: 'internlm-color.svg',
	kimi: 'kimi-color.svg',
	lg: 'lg-color.svg',
	meta: 'meta-color.svg',
	microsoft: 'microsoft-color.svg',
	minimax: 'minimax-color.svg',
	mistral: 'mistral-color.svg',
	nvidia: 'nvidia-color.svg',
	perplexity: 'perplexity-color.svg',
	qwen: 'qwen-color.svg',
	stability: 'stability-color.svg',
	stepfun: 'stepfun-color.svg',
	tencent: 'tencent-color.svg',
	tii: 'tii-color.svg',
	upstage: 'upstage-color.svg',
	yi: 'yi-color.svg',
};

const MONO_IN_DARK_SLUGS = new Set(['aws', 'kimi', 'yi']);

function firstOrganization(organization: string): string {
	return organization.split(',')[0].trim();
}

function resolveLogoSlug(modelName: string, organization: string): string | null {
	const modelRule = MODEL_LOGO_RULES.find((rule) => rule.pattern.test(modelName));
	return modelRule?.slug ?? ORGANIZATION_LOGOS[firstOrganization(organization)] ?? null;
}

/**
 * Resolves local LobeHub logo assets for a model or its organization.
 *
 * @param modelName - Display name of the model.
 * @param organization - Organization string from the dataset.
 * @returns Logo asset variants, or null when no matching logo exists.
 */
export function getModelLogoAsset(modelName: string, organization: string): ModelLogoAsset | null {
	const slug = resolveLogoSlug(modelName, organization);

	if (!slug) {
		return null;
	}

	const colorFile = COLOR_LOGO_FILES[slug];
	const monoUrl = `/logos/${slug}.svg`;

	if (!colorFile) {
		return { colorUrl: null, monoUrl, monoInDark: false };
	}

	return {
		colorUrl: `/logos/${colorFile}`,
		monoUrl,
		monoInDark: MONO_IN_DARK_SLUGS.has(slug),
	};
}
