/**
 * Navigation link descriptor used by the navbar and footer.
 */
export interface NavItem {
	label: string;
	href: string;
	external?: boolean;
}

/**
 * Identifiers for sites listed in the brand dropdown menu.
 */
export type SiteId = 'portfolio' | 'blog' | 'cv' | 'burn' | 'llm-timeline' | 'belajar-cpns';

/**
 * An external site listed in the brand dropdown menu.
 */
export interface SiteMenuItem {
	/** Stable identifier used to mark the active site. */
	id: SiteId;
	/** Display text for the site. */
	label: string;
	/** Destination URL of the site. */
	href: string;
	/** One-line description shown under the label. */
	description: string;
	/** Absolute URL of the site favicon. */
	favicon: string;
	/** Whether the site opens in a new tab because it is visually separate. */
	external?: boolean;
}
