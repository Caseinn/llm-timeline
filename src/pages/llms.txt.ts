import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '@/lib/llms';
import { getTimelineMeta } from '@/lib/models';
import { resolveSiteOrigin } from '@/lib/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
	const meta = await getTimelineMeta();
	const origin = resolveSiteOrigin(site);
	return new Response(buildLlmsTxt(origin, meta), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
};
