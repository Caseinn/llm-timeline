import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

/**
 * Open state and element refs for the anchored sites menu.
 */
export interface UseSiteMenuResult {
	/** Whether the panel is open. */
	open: boolean;
	/** Ref for the wrapper around the trigger and panel. */
	containerRef: RefObject<HTMLDivElement | null>;
	/** Ref for the trigger button. */
	triggerRef: RefObject<HTMLButtonElement | null>;
	/** Toggles the panel between open and closed. */
	toggle: () => void;
}

/**
 * Manages open state, outside presses, focus loss, and Escape for an anchored menu.
 *
 * @returns Open state, refs, and toggle control for the menu.
 */
export function useSiteMenu(): UseSiteMenuResult {
	const [open, setOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);

	const toggle = useCallback((): void => {
		setOpen((value) => !value);
	}, []);

	useEffect(() => {
		if (!open) {
			return;
		}

		const container = containerRef.current;

		const handlePointerDown = (event: PointerEvent): void => {
			if (container && !container.contains(event.target as Node)) {
				setOpen(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent): void => {
			if (event.key === 'Escape') {
				setOpen(false);
				triggerRef.current?.focus();
			}
		};

		const handleFocusOut = (event: FocusEvent): void => {
			if (container && !container.contains(event.relatedTarget as Node | null)) {
				setOpen(false);
			}
		};

		document.addEventListener('pointerdown', handlePointerDown);
		document.addEventListener('keydown', handleKeyDown);
		container?.addEventListener('focusout', handleFocusOut);

		return () => {
			document.removeEventListener('pointerdown', handlePointerDown);
			document.removeEventListener('keydown', handleKeyDown);
			container?.removeEventListener('focusout', handleFocusOut);
		};
	}, [open]);

	return { open, containerRef, triggerRef, toggle };
}
