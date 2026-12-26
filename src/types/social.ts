import type { Icon } from '@phosphor-icons/react';

/**
 * A social profile link shown on the about page and footer.
 */
export interface SocialLink {
	label: string;
	username: string;
	href: string;
	Icon: Icon;
}
