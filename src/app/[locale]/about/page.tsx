import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import Process from '@/components/sections/Process';
import FinalCta from '@/components/sections/FinalCta';
import { Card, Label, PageHeader, Section } from '@/components/ui';

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'aboutPage' });
    return buildMetadata({ locale, href: '/about', title: t('seoTitle'), description: t('seoDescription') });
}

export default async function AboutPage({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'aboutPage' });
    const tProcess = await getTranslations({ locale, namespace: 'process' });
    const tCta = await getTranslations({ locale, namespace: 'cta' });
    const principles = t.raw('principles') as { title: string; text: string }[];
    const facts = t.raw('facts') as { key: string; value: string }[];

    return (
        <>
            <PageHeader label={t('label')} title={t('title')} lead={t('lead')} />

            <section className="page-block" aria-label={t('factsLabel')}>
                <div className="container">
                    <p className="label facts-intro">{t('factsIntro')}</p>
                    <dl className="facts">
                        {facts.map((f) => (
                            <div key={f.key} className="reveal">
                                <dt className="label">{f.key}</dt>
                                <dd>{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <Section id="principles" index="01" label={t('principlesLabel')} title={t('principlesTitle')}>
                <ul className="principles" role="list">
                    {principles.map((p, i) => (
                        <li key={p.title} className="reveal">
                            <Card className="principle">
                                <Label index={String(i + 1).padStart(2, '0')}>{p.title}</Label>
                                <p>{p.text}</p>
                            </Card>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section id="process" index="02" label={tProcess('label')} title={tProcess('title')} intro={tProcess('intro')}>
                <Process />
            </Section>

            <FinalCta title={t('ctaTitle')} text={t('ctaText')} button={tCta('button')} />
        </>
    );
}
