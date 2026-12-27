import { faqItems } from './faq';
import {
	defaultSiteUrl,
	ogImageAlt,
	ogImageHeight,
	ogImagePath,
	ogImageWidth,
	siteAuthor,
	siteAuthorSite,
	siteAuthorUrl,
	siteDescription,
	siteHandle,
	siteInstagramUrl,
	siteLanguage,
	siteLinkedinUrl,
	siteName,
	siteTitle,
} from './site';
import type { SeoData } from '@/types/seo';

/**
 * Resolves the absolute site origin from Astro config, falling back to the production default.
 *
 * @param site - Site URL configured through Astro, if any.
 * @returns Site origin with no trailing slash.
 */
export function resolveSiteOrigin(site: URL | undefined): string {
	return (site ?? new URL(defaultSiteUrl)).origin;
}

/**
 * Builds an absolute URL for a root-relative path on the site.
 *
 * @param origin - Absolute site origin.
 * @param pathname - Root-relative path on the site.
 * @returns Absolute URL without query string or hash.
 */
export function buildAbsoluteUrl(origin: string, pathname: string): string {
	const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
	return new URL(normalizedPath, origin).href;
}

function serializeJsonLd(value: unknown): string {
	return JSON.stringify(value).replace(/</g, '\\u003c');
}

function createAuthorJsonLd(): Record<string, unknown> {
	return {
		'@type': 'Person',
		name: siteAuthor,
		alternateName: siteHandle,
		url: siteAuthorUrl,
		sameAs: [siteAuthorUrl, siteAuthorSite, siteInstagramUrl, siteLinkedinUrl],
	};
}

function buildSeoData(
	site: URL | undefined,
	pathname: string,
	title: string,
	description: string,
	jsonLdValue: unknown,
	robots?: string,
): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const imageUrl = buildAbsoluteUrl(origin, ogImagePath);

	return {
		title,
		description,
		siteName,
		canonicalUrl,
		imageUrl,
		imageWidth: ogImageWidth,
		imageHeight: ogImageHeight,
		imageAlt: ogImageAlt,
		jsonLd: serializeJsonLd(jsonLdValue),
		author: siteAuthor,
		robots,
	};
}

/**
 * Creates head metadata for the timeline home page.
 *
 * @param site - Site URL configured through Astro, if any.
 * @param pathname - Root-relative path used for the canonical URL.
 * @returns SEO values consumed by the head component.
 */
export function createTimelineSeoData(site: URL | undefined, pathname = '/'): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: siteName,
		url: canonicalUrl,
		description: siteDescription,
		applicationCategory: 'ReferenceApplication',
		operatingSystem: 'Web',
		browserRequirements: 'Requires JavaScript',
		inLanguage: siteLanguage,
		isAccessibleForFree: true,
		author: createAuthorJsonLd(),
		creator: createAuthorJsonLd(),
		publisher: createAuthorJsonLd(),
		about: {
			'@type': 'Dataset',
			name: 'Epoch AI Data on AI models',
			description:
				'Public dataset of AI models tracked by Epoch AI, filtered to language and multimodal models released since 2018.',
			license: 'https://creativecommons.org/licenses/by/4.0/',
			isAccessibleForFree: true,
		},
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
		},
	};

	return buildSeoData(site, pathname, siteTitle, siteDescription, jsonLd);
}

/**
 * Creates head metadata for the about page, including FAQ structured data.
 *
 * @param site - Site URL configured through Astro, if any.
 * @param pathname - Root-relative path used for the canonical URL.
 * @returns SEO values consumed by the head component.
 */
export function createAboutSeoData(site: URL | undefined, pathname = '/about'): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const title = `About — ${siteName}`;
	const description =
		'How LLM Timeline filters Epoch AI model data into an LLM-only timeline and where the data comes from.';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqItems.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer,
			},
		})),
		url: canonicalUrl,
		inLanguage: siteLanguage,
	};

	return buildSeoData(site, pathname, title, description, jsonLd);
}

/**
 * Creates head metadata for the custom 404 page.
 *
 * @param site - Site URL configured through Astro, if any.
 * @returns SEO values with noindex robots metadata.
 */
export function createNotFoundSeoData(site: URL | undefined): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, '/404');
	const title = `Page not found — ${siteName}`;
	const description = 'The page you requested does not exist or has moved.';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: title,
		url: canonicalUrl,
		description,
		inLanguage: siteLanguage,
	};

	return buildSeoData(site, '/404', title, description, jsonLd, 'noindex, follow');
}

/**
 * Builds robots.txt content that points crawlers to the sitemap index.
 *
 * @param sitemapUrl - Absolute URL of the sitemap index.
 * @returns robots.txt body.
 */
export function buildRobotsTxt(sitemapUrl: string): string {
	return ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');
}
