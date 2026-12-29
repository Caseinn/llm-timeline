import type { SiteMenuItem } from '@/types/navigation';

/**
 * External sites listed in the brand dropdown menu, in shared order.
 */
export const siteMenuItems: SiteMenuItem[] = [
	{
		id: 'portfolio',
		label: 'Home',
		href: 'https://ditorifki.my.id',
		description: 'Projects, writing, and links.',
		favicon: 'https://www.ditorifki.my.id/favicon.svg',
	},
	{
		id: 'blog',
		label: 'Blog',
		href: 'https://blog.ditorifki.my.id/',
		description: 'Notes and posts.',
		favicon: 'https://blog.ditorifki.my.id/favicon.svg',
	},
	{
		id: 'cv',
		label: 'CV',
		href: 'https://cv.ditorifki.my.id',
		description: 'Resume and background.',
		favicon: 'https://cv.ditorifki.my.id/favicon.svg',
		external: true,
	},
	{
		id: 'burn',
		label: 'Burn',
		href: 'https://burn.ditorifki.my.id',
		description: 'Token spend tracker.',
		favicon: 'https://burn.ditorifki.my.id/favicon.svg',
		external: true,
	},
	{
		id: 'llm-timeline',
		label: 'LLM Timeline',
		href: 'https://llm-timeline.ditorifki.my.id',
		description: 'Language models since 2018.',
		favicon: 'https://llm-timeline.ditorifki.my.id/favicon.svg',
	},
];
