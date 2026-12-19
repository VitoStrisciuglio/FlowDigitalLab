import type { ReactNode } from 'react';
import Label from './Label';

interface PageHeaderProps {
    label: string;
    index?: string;
    title: ReactNode;
    lead?: ReactNode;
    children?: ReactNode;
}

/** Header for inner pages: mono label, large H1, lead paragraph. */
export default function PageHeader({ label, index, title, lead, children }: PageHeaderProps) {
    return (
        <header className="page-header">
            <div className="container page-header-grid">
                <Label index={index} className="page-header-label">{label}</Label>
                <h1 className="page-header-title">{title}</h1>
                {lead && <p className="page-header-lead">{lead}</p>}
                {children}
            </div>
        </header>
    );
}
