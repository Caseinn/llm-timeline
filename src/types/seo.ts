/**
 * Head metadata consumed by the SEO head component.
 */
export interface SeoData {
	title: string;
	description: string;
	siteName: string;
	canonicalUrl: string;
	imageUrl: string;
	imageWidth: number;
	imageHeight: number;
	imageAlt: string;
	jsonLd: string;
	author: string;
	robots?: string;
}
