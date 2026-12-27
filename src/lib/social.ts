import { GithubLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react';
import {
	siteAuthorUrl,
	siteHandle,
	siteInstagramHandle,
	siteInstagramUrl,
	siteLinkedinHandle,
	siteLinkedinUrl,
} from './site';
import type { SocialLink } from '@/types/social';

/**
 * Social profiles linked from the about page and footer.
 */
export const socialLinks: SocialLink[] = [
	{
		label: 'GitHub',
		username: siteHandle,
		href: siteAuthorUrl,
		Icon: GithubLogo,
	},
	{
		label: 'Instagram',
		username: siteInstagramHandle,
		href: siteInstagramUrl,
		Icon: InstagramLogo,
	},
	{
		label: 'LinkedIn',
		username: siteLinkedinHandle,
		href: siteLinkedinUrl,
		Icon: LinkedinLogo,
	},
];
