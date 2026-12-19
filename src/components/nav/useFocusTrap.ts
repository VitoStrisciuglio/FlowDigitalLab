import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

function focusables(container: HTMLElement): HTMLElement[] {
    return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);
}

interface Options {
    active: boolean;
    containerRef: RefObject<HTMLElement | null>;
    onEscape: () => void;
}

/**
 * Keeps keyboard focus inside `containerRef` while active, closes on Escape,
 * and restores focus to the previously focused element on close.
 * Adapted from the focus trap in 21st.dev "Immersive Full Screen Navigation".
 */
export function useFocusTrap({ active, containerRef, onEscape }: Options) {
    const escapeRef = useRef(onEscape);
    escapeRef.current = onEscape;

    useEffect(() => {
        const container = containerRef.current;
        if (!active || !container) return;
        const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                escapeRef.current();
                return;
            }
            if (event.key !== 'Tab') return;
            const items = focusables(container);
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            const current = document.activeElement;
            if (event.shiftKey && (current === first || !container.contains(current))) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (current === last || !container.contains(current))) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            if (previous && document.contains(previous)) previous.focus();
        };
    }, [active, containerRef]);
}
