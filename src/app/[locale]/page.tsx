import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import ServicesList from '@/components/sections/ServicesList';
import ProjectsSection from '@/components/sections/ProjectsSection';
import Process from '@/components/sections/Process';
import FinalCta from '@/components/sections/FinalCta';
import { Button, Section } from '@/components/ui';

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'home' });
    return buildMetadata({ locale, href: '/', title: t('seoTitle'), description: t('seoDescription') });
}

export default async function HomePage({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const tServices = await getTranslations({ locale, namespace: 'services' });
    const tProjects = await getTranslations({ locale, namespace: 'projects' });
    const tProcess = await getTranslations({ locale, namespace: 'process' });
    const tCta = await getTranslations({ locale, namespace: 'cta' });

    return (
        <>
            <Hero />
            <Manifesto />
            <Section id="services" index="01" label={tServices('label')} title={tServices('title')} intro={tServices('intro')}>
                <ServicesList />
                <div className="section-action">
                    <Button href="/services" variant="secondary" arrow>{tServices('viewAll')}</Button>
                </div>
            </Section>
            <Section id="projects" index="02" label={tProjects('label')} title={tProjects('title')} intro={tProjects('intro')}>
                <ProjectsSection />
                <div className="section-action">
                    <Button href="/projects" variant="secondary" arrow>{tProjects('cta')}</Button>
                </div>
            </Section>
            <Section id="process" index="03" label={tProcess('label')} title={tProcess('title')} intro={tProcess('intro')}>
                <Process />
            </Section>
            <FinalCta
                title={<>{tCta('title1')}<br />{tCta('title2')}</>}
                text={tCta('text')}
                button={tCta('button')}
            />
        </>
    );
}
