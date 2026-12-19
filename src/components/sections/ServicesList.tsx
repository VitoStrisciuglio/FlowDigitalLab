import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ServiceSlug } from '@/i18n/routing';

interface ServiceItem {
    slug: ServiceSlug;
    title: string;
    short: string;
    tags: string[];
}

/**
 * Numbered service rows: mono index, title, summary, deliverable tags and an
 * arrow that fills on hover. Structure adapted from 21st.dev "Services List"
 * (balick/services-01), restyled with Flow Digital Lab tokens.
 */
export default function ServicesList() {
    const t = useTranslations('services');
    const items = t.raw('items') as ServiceItem[];

    return (
        <ol className="services-list" role="list">
            {items.map((s, i) => (
                <li key={s.slug} className="reveal">
                    <Link href={{ pathname: '/services/[slug]', params: { slug: s.slug } }} className="service-row">
                        <span className="label service-index">[{String(i + 1).padStart(2, '0')}]</span>
                        <h3 className="service-title">{s.title}</h3>
                        <div className="service-body">
                            <p>{s.short}</p>
                            <ul className="chips" role="list" aria-label={t('deliverables')}>
                                {s.tags.map((tag) => (
                                    <li key={tag} className="chip">{tag}</li>
                                ))}
                            </ul>
                        </div>
                        <span className="service-arrow" aria-hidden="true">
                            <ArrowUpRight size={18} />
                        </span>
                    </Link>
                </li>
            ))}
        </ol>
    );
}
