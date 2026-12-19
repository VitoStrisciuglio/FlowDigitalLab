import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, SERVICE_SLUGS, type ServiceSlug } from '@/i18n/routing';
import { SITE_NAME, SITE_URL, buildMetadata, localizedPath } from '@/lib/seo';
import Process from '@/components/sections/Process';
import FinalCta from '@/components/sections/FinalCta';
import { Card, Label, PageHeader, Section } from '@/components/ui';

interface PageProps {
    params: Promise<{ locale: string; slug: string }>;
}

const isSlug = (s: string): s is ServiceSlug => (SERVICE_SLUGS as readonly string[]).includes(s);

export function generateStaticParams() {
    return routing.locales.flatMap((locale) => SERVICE_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    if (!isSlug(slug)) return {};
    const t = await getTranslations({ locale, namespace: `servicePages.${slug}` });
    return buildMetadata({
        locale,
        href: { pathname: '/services/[slug]', params: { slug } },
        title: t('seoTitle'),
        description: t('seoDescription'),
    });
}

interface Deliverable { title: string; text: string }

export default async function ServiceDetailPage({ params }: PageProps) {
    const { locale, slug } = await params;
    if (!isSlug(slug)) notFound();
    setRequestLocale(locale);

    const t = await getTranslations({ locale, namespace: `servicePages.${slug}` });
    const tl = await getTranslations({ locale, namespace: 'servicePages.labels' });
    const tServices = await getTranslations({ locale, namespace: 'services' });
    const tProcess = await getTranslations({ locale, namespace: 'process' });
    const tCta = await getTranslations({ locale, namespace: 'cta' });
    const items = tServices.raw('items') as { slug: ServiceSlug; title: string; short: string }[];

    const index = SERVICE_SLUGS.indexOf(slug);
    const current = items[index];
    const deliverables = t.raw('deliverables') as Deliverable[];
    const when = t.raw('when') as string[];
    const tools = t.raw('tools') as string[];
    const others = items.filter((s) => s.slug !== slug);
    const url = `${SITE_URL}${localizedPath(locale, { pathname: '/services/[slug]', params: { slug } })}`;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                name: current.title,
                description: t('seoDescription'),
                url,
                inLanguage: locale,
                provider: { '@type': 'ProfessionalService', name: SITE_NAME, url: SITE_URL },
                areaServed: 'IT',
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${localizedPath(locale, '/')}` },
                    { '@type': 'ListItem', position: 2, name: tl('all'), item: `${SITE_URL}${localizedPath(locale, '/services')}` },
                    { '@type': 'ListItem', position: 3, name: current.title, item: url },
                ],
            },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <PageHeader
                label={`${tl('index')} // ${current.title}`}
                index={String(index + 1).padStart(2, '0')}
                title={t('title')}
                lead={t('lead')}
            />

            <Section id="what" index="01" label={tl('whatWeDo')} title={current.title}>
                <ul className="deliverables" role="list">
                    {deliverables.map((d, i) => (
                        <li key={d.title} className="reveal">
                            <Card className="deliverable">
                                <span className="label label-num">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{d.title}</h3>
                                <p>{d.text}</p>
                            </Card>
                        </li>
                    ))}
                </ul>
            </Section>

            <section className="section" aria-labelledby="when-title">
                <div className="container split">
                    <div>
                        <Label index="02">{tl('when')}</Label>
                        <h2 id="when-title" className="split-title">{tl('when')}</h2>
                    </div>
                    <ul className="checklist" role="list">
                        {when.map((w) => (
                            <li key={w} className="reveal">{w}</li>
                        ))}
                    </ul>
                </div>
                <div className="container split split-tools">
                    <Label index="03">{tl('tools')}</Label>
                    <ul className="chips" role="list">
                        {tools.map((x) => (
                            <li key={x} className="chip">{x}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <Section id="process" index="04" label={tl('process')} title={tProcess('title')} intro={tl('processText')}>
                <Process />
            </Section>

            <section className="section" aria-labelledby="others-title">
                <div className="container">
                    <Label index="05">{tl('others')}</Label>
                    <h2 id="others-title" className="sr-only">{tl('others')}</h2>
                    <ul className="others" role="list">
                        {others.map((s) => (
                            <li key={s.slug}>
                                <Link href={{ pathname: '/services/[slug]', params: { slug: s.slug } }} className="other-link">
                                    <span>{s.title}</span>
                                    <span aria-hidden="true">&rarr;</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <FinalCta title={<>{tCta('title1')}<br />{tCta('title2')}</>} text={tCta('text')} button={t('cta')} />
        </>
    );
}
