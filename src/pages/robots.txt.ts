import type { APIRoute } from 'astro';
import { buildAbsoluteUrl, buildRobotsTxt, resolveSiteOrigin } from '@/lib/seo';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
	const origin = resolveSiteOrigin(site);
	const sitemapUrl = buildAbsoluteUrl(origin, '/sitemap-index.xml');
	return new Response(buildRobotsTxt(sitemapUrl), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
