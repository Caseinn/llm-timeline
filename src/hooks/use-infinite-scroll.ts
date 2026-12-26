import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

/**
 * Observes a sentinel element and calls an action when it enters the viewport.
 *
 * @param onIntersect - Callback invoked when the sentinel becomes visible.
 * @param enabled - Whether observation is active.
 * @returns Ref attached to the sentinel element.
 */
export function useInfiniteScroll(
	onIntersect: () => void,
	enabled: boolean,
): RefObject<HTMLDivElement | null> {
	const sentinelRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const sentinel = sentinelRef.current;

		if (!sentinel || !enabled) {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (entry?.isIntersecting) {
					onIntersect();
				}
			},
			{ rootMargin: '400px 0px' },
		);

		observer.observe(sentinel);
		return () => observer.disconnect();
	}, [enabled, onIntersect]);

	return sentinelRef;
}
