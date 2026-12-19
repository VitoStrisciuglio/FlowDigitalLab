import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import ServicesList from '@/components/sections/ServicesList';
import Process from '@/components/sections/Process';
import FinalCta from '@/components/sections/FinalCta';
import { PageHeader, Section } from '@/components/ui';

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'servicesPage' });
    return buildMetadata({ locale, href: '/services', title: t('seoTitle'), description: t('seoDescription') });
}

export default async function ServicesPage({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'servicesPage' });
    const tProcess = await getTranslations({ locale, namespace: 'process' });
    const tCta = await getTranslations({ locale, namespace: 'cta' });

    return (
        <>
            <PageHeader label={t('label')} title={t('title')} lead={t('lead')} />
            <div className="container page-block">
                <ServicesList />
            </div>
            <Section id="process" index="02" label={tProcess('label')} title={tProcess('title')} intro={t('processCta')}>
                <Process />
            </Section>
            <FinalCta title={<>{tCta('title1')}<br />{tCta('title2')}</>} text={tCta('text')} button={tCta('button')} />
        </>
    );
}
