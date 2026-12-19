import type { ReactNode } from 'react';
import Label from './Label';

interface SectionProps {
    id?: string;
    index?: string;
    label: string;
    title: ReactNode;
    intro?: ReactNode;
    children: ReactNode;
    className?: string;
}

/** Standard section: top hairline, mono label row, large heading, optional intro, then content. */
export default function Section({ id, index, label, title, intro, children, className }: SectionProps) {
    const headingId = id ? `${id}-title` : undefined;
    return (
        <section id={id} aria-labelledby={headingId} className={`section${className ? ` ${className}` : ''}`}>
            <div className="container">
                <header className="section-head">
                    <Label index={index}>{label}</Label>
                    <h2 id={headingId}>{title}</h2>
                    {intro && <p>{intro}</p>}
                </header>
                {children}
            </div>
        </section>
    );
}
