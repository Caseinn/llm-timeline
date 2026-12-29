import type { SiteId } from '@/types/navigation';

/**
 * Site-wide branding, author, and metadata defaults.
 */
export const siteName = 'LLM Timeline';

/**
 * Identifier for this site in the shared sites menu.
 */
export const siteId: SiteId = 'llm-timeline';

/**
 * Default meta description used across the site.
 */
export const siteDescription =
	'LLM-only timeline of language and multimodal models released since 2018, sourced from Epoch AI.';

/**
 * Short tagline used in metadata, previews, and documentation.
 */
export const siteTagline = 'Language and multimodal models since 2018.';

/**
 * Page title shown in browser tabs and search results.
 */
export const siteTitle = `${siteName} — Language and multimodal models since 2018`;

/**
 * Author credited in site metadata and structured data.
 */
export const siteAuthor = 'Dito Rifki Irawan';

/**
 * Online handle credited alongside the author name.
 */
export const siteHandle = 'Caseinn';

/**
 * GitHub profile URL for the author.
 */
export const siteAuthorUrl = 'https://github.com/Caseinn';

/**
 * Instagram profile URL for the author.
 */
export const siteInstagramUrl = 'https://instagram.com/ditorifkii';

/**
 * Instagram handle for the author.
 */
export const siteInstagramHandle = 'ditorifkii';

/**
 * LinkedIn profile URL for the author.
 */
export const siteLinkedinUrl = 'https://linkedin.com/in/ditorifki';

/**
 * LinkedIn handle for the author.
 */
export const siteLinkedinHandle = 'ditorifki';

/**
 * Personal site URL for the author.
 */
export const siteAuthorSite = 'https://ditorifki.my.id';

/**
 * Fallback production origin used when no site URL is configured.
 */
export const defaultSiteUrl = 'https://llm-timeline.ditorifki.my.id';

/**
 * Public host name shown in the footer.
 */
export const siteDomain = 'llm-timeline.ditorifki.my.id';

/**
 * Social preview image path relative to the site root.
 */
export const ogImagePath = '/og-image.png';

/**
 * Social preview image width in pixels.
 */
export const ogImageWidth = 1200;

/**
 * Social preview image height in pixels.
 */
export const ogImageHeight = 630;

/**
 * Social preview image alt text.
 */
export const ogImageAlt = 'LLM Timeline — language and multimodal models since 2018';

/**
 * Site language used in structured data.
 */
export const siteLanguage = 'en';

/**
 * External source page for the Epoch AI models dataset.
 */
export const sourceDataUrl = 'https://epoch.ai/data/ai-models';

/**
 * Attribution text required by the Epoch AI CC BY 4.0 license.
 */
export const sourceAttribution = 'Epoch AI, Data on AI models';
