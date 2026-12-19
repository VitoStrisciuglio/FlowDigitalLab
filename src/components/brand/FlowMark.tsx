import type { CSSProperties } from 'react';
import { SYMBOL } from './logo-geometry';

/** The three blades of the official symbol, split so each can move independently. */
const BLADES = SYMBOL.d.split(/(?=M )/);

/**
 * Decorative large-format symbol for the hero. Same geometry as the logo,
 * flat currentColor, animated with CSS only (see .flow-blade in site.css).
 */
export default function FlowMark({ className }: { className?: string }) {
    return (
        <svg
            className={`flow-mark${className ? ` ${className}` : ''}`}
            viewBox={`0 0 ${SYMBOL.w} ${SYMBOL.h}`}
            aria-hidden="true"
            focusable="false"
            fill="currentColor"
        >
            {BLADES.map((d, i) => (
                <path key={i} className="flow-blade" style={{ '--i': i } as CSSProperties} fillRule="evenodd" d={d} />
            ))}
        </svg>
    );
}
