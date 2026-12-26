import { GithubLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react';
import type { SocialLink } from '@/types/social';

/**
 * Social profiles linked from the about page and footer.
 */
export const socialLinks: SocialLink[] = [
	{
		label: 'GitHub',
		username: 'Caseinn',
		href: 'https://github.com/Caseinn',
		Icon: GithubLogo,
	},
	{
		label: 'Instagram',
		username: 'ditorifkii',
		href: 'https://instagram.com/ditorifkii',
		Icon: InstagramLogo,
	},
	{
		label: 'LinkedIn',
		username: 'ditorifki',
		href: 'https://linkedin.com/in/ditorifki',
		Icon: LinkedinLogo,
	},
];
