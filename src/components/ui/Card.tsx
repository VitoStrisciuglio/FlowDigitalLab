import type { ElementType, ReactNode } from 'react';

interface CardProps {
    as?: ElementType;
    interactive?: boolean;
    className?: string;
    children: ReactNode;
}

/** Hairline-bordered surface. No shadow, gradient or blur — hover steps the surface and border. */
export default function Card({ as: Tag = 'div', interactive = false, className, children }: CardProps) {
    return <Tag className={`card${interactive ? ' card-interactive' : ''}${className ? ` ${className}` : ''}`}>{children}</Tag>;
}
