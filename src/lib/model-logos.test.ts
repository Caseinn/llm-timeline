import { describe, expect, test } from 'bun:test';
import { getModelLogoAsset } from '@/lib/model-logos';

describe('getModelLogoAsset', () => {
	test('prefers colored model-family logos', () => {
		expect(getModelLogoAsset('Claude Opus 5.6', 'Anthropic')).toEqual({
			colorUrl: '/logos/claude-color.svg',
			monoUrl: '/logos/claude.svg',
			monoInDark: false,
		});
		expect(getModelLogoAsset('Qwen4-Max', 'Alibaba')?.colorUrl).toBe('/logos/qwen-color.svg');
		expect(getModelLogoAsset('Gemini 4 Neon', 'Google DeepMind')?.colorUrl).toBe(
			'/logos/gemini-color.svg',
		);
	});

	test('falls back to organization logos', () => {
		expect(getModelLogoAsset('Muse Ember', 'Meta AI')?.colorUrl).toBe('/logos/meta-color.svg');
		expect(getModelLogoAsset('Llama 3.1', 'Meta AI')?.colorUrl).toBe('/logos/meta-color.svg');
		expect(getModelLogoAsset('Cogito', 'Meta AI, Other Lab')?.colorUrl).toBe(
			'/logos/meta-color.svg',
		);
	});

	test('maps GLM and Z.ai models to the Z.ai mark', () => {
		expect(getModelLogoAsset('GLM-5.4', 'Z.ai (Zhipu AI)')).toEqual({
			colorUrl: null,
			monoUrl: '/logos/zai.svg',
			monoInDark: false,
		});
		expect(getModelLogoAsset('Model X', 'Z.ai (Zhipu AI), Tsinghua University')?.monoUrl).toBe(
			'/logos/zai.svg',
		);
	});

	test('uses monochrome assets when no color variant exists', () => {
		expect(getModelLogoAsset('GPT-5', 'OpenAI')).toEqual({
			colorUrl: null,
			monoUrl: '/logos/openai.svg',
			monoInDark: false,
		});
	});

	test('marks logos with currentColor parts for dark fallback', () => {
		expect(getModelLogoAsset('Kimi 1.6', 'Moonshot')).toEqual({
			colorUrl: '/logos/kimi-color.svg',
			monoUrl: '/logos/kimi.svg',
			monoInDark: true,
		});
	});

	test('returns null when no logo is available', () => {
		expect(getModelLogoAsset('Mystery Model', 'Unknown organization')).toBeNull();
	});
});
