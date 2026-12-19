import { Link } from '@/i18n/navigation';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface FinalCtaProps {
    title: ReactNode;
    text: string;
    button: string;
}

/** Inverted full-width band that closes pages. */
export default function FinalCta({ title, text, button }: FinalCtaProps) {
    return (
        <section className="cta-band" aria-labelledby="cta-title">
            <div className="container cta-inner">
                <h2 id="cta-title" className="cta-title">{title}</h2>
                <div className="cta-side">
                    <p>{text}</p>
                    <Link href="/contact" className="btn btn-inverse">
                        {button}
                        <ArrowUpRight className="btn-icon" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
