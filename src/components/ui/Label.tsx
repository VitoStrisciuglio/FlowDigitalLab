import type { ReactNode } from 'react';

interface LabelProps {
    /** Index, rendered as `[01 // ...]`. */
    index?: string;
    className?: string;
    children: ReactNode;
}

/** JetBrains Mono technical micro-label: `[01 // WEB ARCHITECTURE]`. */
export default function Label({ index, className, children }: LabelProps) {
    return (
        <span className={`label${className ? ` ${className}` : ''}`}>
            [{index && <span className="label-num">{index}</span>}
            {index && ' // '}
            {children}]
        </span>
    );
}
