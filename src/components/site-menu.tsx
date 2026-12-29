import type { ReactNode } from 'react';
import { useState } from 'react';
import { ArrowSquareOut, CaretDown, Check, Globe } from '@phosphor-icons/react';
import { useSiteMenu } from '@/hooks/use-site-menu';
import { siteId, siteName } from '@/lib/site';
import { siteMenuItems } from '@/lib/sites';
import { cn } from '@/lib/utils';
import type { SiteMenuItem } from '@/types/navigation';

interface SiteFaviconProps {
	item: SiteMenuItem;
}

function SiteFavicon({ item }: SiteFaviconProps): ReactNode {
	const [failed, setFailed] = useState(false);

	if (failed) {
		return <Globe className="text-muted-foreground size-5 shrink-0" weight="bold" />;
	}

	return (
		<img
			src={item.favicon}
			alt=""
			width={20}
			height={20}
			className="size-5 shrink-0"
			onError={() => setFailed(true)}
		/>
	);
}

export function SiteMenu(): ReactNode {
	const { open, containerRef, triggerRef, toggle } = useSiteMenu();

	return (
		<div ref={containerRef} className="relative shrink-0">
			<button
				ref={triggerRef}
				type="button"
				aria-label={`${siteName} — open sites menu`}
				aria-expanded={open}
				aria-controls="site-menu-panel"
				onClick={toggle}
				className="group text-foreground inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-sm text-sm font-medium tracking-tight outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring)] md:h-8"
			>
				<img src="/favicon.svg" alt="" width={28} height={28} className="size-7 dark:hidden" />
				<img
					src="/favicon-white.svg"
					alt=""
					width={28}
					height={28}
					className="hidden size-7 dark:block"
				/>
				<span className="text-foreground font-mono text-[13px] tracking-tight">{siteName}</span>
				<CaretDown
					className={cn(
						'text-muted-foreground size-3.5 transition-transform',
						open && 'rotate-180',
					)}
					weight="bold"
				/>
			</button>

			{open ? (
				<div
					id="site-menu-panel"
					className="bg-popover text-popover-foreground ring-foreground/10 animate-in fade-in-0 zoom-in-95 absolute top-full left-0 z-50 mt-2 max-h-[calc(100dvh-4rem)] w-72 max-w-[calc(100vw-2rem)] origin-top-left overflow-y-auto rounded-lg p-1.5 shadow-md ring-1 duration-100"
				>
					<div className="text-muted-foreground px-1.5 py-1 text-xs font-medium">Elsewhere</div>

					{siteMenuItems.map((item) => {
						const active = item.id === siteId;

						return (
							<a
								key={item.id}
								href={item.href}
								target={item.external ? '_blank' : undefined}
								rel={item.external ? 'noopener noreferrer' : undefined}
								aria-current={active ? 'page' : undefined}
								className={cn(
									'hover:bg-accent focus-visible:bg-accent focus-visible:text-accent-foreground relative flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm outline-hidden select-none',
									active && 'bg-accent',
								)}
							>
								<SiteFavicon item={item} />

								<span className="flex min-w-0 flex-col">
									<span className="text-foreground text-sm leading-tight font-medium">
										{item.label}
									</span>
									<span className="text-muted-foreground text-xs leading-snug">
										{item.description}
									</span>
								</span>

								{active ? (
									<Check
										className="text-muted-foreground ml-auto size-3.5 shrink-0"
										weight="bold"
									/>
								) : item.external ? (
									<ArrowSquareOut
										className="text-muted-foreground ml-auto size-3.5 shrink-0"
										weight="bold"
									/>
								) : null}
							</a>
						);
					})}
				</div>
			) : null}
		</div>
	);
}
