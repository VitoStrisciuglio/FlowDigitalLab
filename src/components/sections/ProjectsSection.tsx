import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { projects } from '@/content/projects';
import Card from '@/components/ui/Card';
import Label from '@/components/ui/Label';

/** Real projects when present; otherwise an honest empty state showing the case-study format. */
export default function ProjectsSection() {
    const t = useTranslations('projects');
    const locale = useLocale() as Locale;
    const fields = t.raw('fields') as { key: string; text: string }[];

    if (projects.length > 0) {
        return (
            <ul className="projects-list" role="list">
                {projects.map((p) => {
                    const c = p.copy[locale];
                    return (
                        <li key={p.slug} className="reveal">
                            <Card as="article" className="project-card">
                                <div className="project-meta">
                                    <Label>{p.category}</Label>
                                    {p.year && <span className="label">{p.year}</span>}
                                </div>
                                <h3>{p.name}</h3>
                                <p>{c.description}</p>
                                <dl className="project-facts">
                                    <div><dt className="label">{fields[0].key}</dt><dd>{c.problem}</dd></div>
                                    <div><dt className="label">{fields[1].key}</dt><dd>{c.solution}</dd></div>
                                    {p.technologies && (
                                        <div>
                                            <dt className="label">{fields[2].key}</dt>
                                            <dd>
                                                <ul className="chips" role="list">
                                                    {p.technologies.map((x) => <li key={x} className="chip">{x}</li>)}
                                                </ul>
                                            </dd>
                                        </div>
                                    )}
                                    {c.results && (
                                        <div>
                                            <dt className="label">{fields[3].key}</dt>
                                            <dd>{c.results.join(' · ')}</dd>
                                        </div>
                                    )}
                                </dl>
                            </Card>
                        </li>
                    );
                })}
            </ul>
        );
    }

    return (
        <div className="projects-empty reveal">
            <div className="projects-empty-lead">
                <span className="badge">{t('emptyBadge')}</span>
                <h3>{t('emptyTitle')}</h3>
                <p>{t('emptyText')}</p>
            </div>
            <div>
                <p className="label projects-format-label">{t('formatLabel')}</p>
                <ul className="slots" role="list">
                    {fields.map((f, i) => (
                        <li key={f.key} className="slot">
                            <span className="label label-num">{String(i + 1).padStart(2, '0')}</span>
                            <strong>{f.key}</strong>
                            <span>{f.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
