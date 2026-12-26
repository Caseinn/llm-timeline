import type { ReactNode } from 'react';
import { socialLinks } from '@/lib/social';

interface SocialLinksProps {
	className?: string;
	iconClassName?: string;
}

export function SocialLinks({ className, iconClassName }: SocialLinksProps): ReactNode {
	return (
		<>
			{socialLinks.map(({ label, username, href, Icon }) => (
				<a
					key={label}
					href={href}
					aria-label={`${label}: ${username}`}
					title={`${label}: ${username}`}
					target="_blank"
					rel="noopener noreferrer"
					className={className}
				>
					<Icon className={iconClassName} />
				</a>
			))}
		</>
	);
}
