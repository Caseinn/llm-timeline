import type { ReactNode } from 'react';
import { SocialLinks } from '@/components/social-links';
import { pageContainer } from '@/lib/layout';
import { formatCount } from '@/lib/model-format';
import { primaryNav } from '@/lib/navigation';
import { siteAuthor, siteDomain, sourceAttribution, sourceDataUrl } from '@/lib/site';
import type { ModelDatasetMeta } from '@/types/epoch-model';

interface FooterGroupProps {
	label: string;
	children: ReactNode;
}

function FooterGroup({ label, children }: FooterGroupProps): ReactNode {
	return (
		<div className="flex items-baseline gap-3">
			<span className="text-muted-foreground w-[72px] shrink-0">{label}</span>
			<span className="flex flex-wrap items-center gap-x-4 gap-y-1.5">{children}</span>
		</div>
	);
}

interface FooterProps {
	meta: ModelDatasetMeta;
}

export function Footer({ meta }: FooterProps): ReactNode {
	return (
		<footer className="w-full">
			<div
				className={`${pageContainer} flex flex-col gap-3.5 pt-14 pb-16 text-[13px] leading-[1.6]`}
			>
				<FooterGroup label="Explore">
					{primaryNav.map((item) => (
						<a
							key={item.label}
							href={item.href}
							className="text-foreground decoration-muted-foreground/50 underline-offset-[3px] hover:underline"
						>
							{item.label}
						</a>
					))}
				</FooterGroup>

				<FooterGroup label="Data">
					<a
						href={sourceDataUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="text-foreground decoration-muted-foreground/50 underline-offset-[3px] hover:underline"
					>
						{sourceAttribution}
					</a>
					<span className="text-muted-foreground">CC BY 4.0</span>
					<span className="text-muted-foreground">{formatCount(meta.count)} models</span>
				</FooterGroup>

				<FooterGroup label="Social">
					<SocialLinks
						className="text-muted-foreground hover:text-foreground inline-flex items-center transition-colors"
						iconClassName="size-3.5"
					/>
				</FooterGroup>

				<div className="text-muted-foreground mt-7 flex items-center justify-between font-mono text-xs">
					<span>© 2026 {siteAuthor}</span>
					<span>{siteDomain}</span>
				</div>
			</div>
		</footer>
	);
}
