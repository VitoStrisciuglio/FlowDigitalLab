import type { Metadata } from 'next';
import { ArrowUpRight, Github, Instagram } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { GITHUB_URL, INSTAGRAM_URL, buildMetadata } from '@/lib/seo';
import ProjectsSection from '@/components/sections/ProjectsSection';
import FinalCta from '@/components/sections/FinalCta';
import { PageHeader } from '@/components/ui';

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'projectsPage' });
    return buildMetadata({ locale, href: '/projects', title: t('seoTitle'), description: t('seoDescription') });
}

export default async function ProjectsPage({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'projectsPage' });
    const tp = await getTranslations({ locale, namespace: 'projects' });
    const tCta = await getTranslations({ locale, namespace: 'cta' });

    return (
        <>
            <PageHeader label={t('label')} title={t('title')} lead={t('lead')} />
            <div className="container page-block">
                <ProjectsSection />
            </div>
            <section className="section" aria-label={t('openSourceTitle')}>
                <div className="container two-up">
                    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="card card-interactive link-card">
                        <span className="link-card-inner">
                            <Github size={22} aria-hidden="true" />
                            <h2>{t('openSourceTitle')}</h2>
                            <p>{t('openSourceText')}</p>
                            <span className="link-card-cta">{t('githubCta')} <ArrowUpRight size={16} aria-hidden="true" /></span>
                        </span>
                    </a>
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="card card-interactive link-card">
                        <span className="link-card-inner">
                            <Instagram size={22} aria-hidden="true" />
                            <h2>{t('instagramTitle')}</h2>
                            <p>{t('instagramText')}</p>
                            <span className="link-card-cta">{t('instagramCta')} <ArrowUpRight size={16} aria-hidden="true" /></span>
                        </span>
                    </a>
                </div>
            </section>
            <FinalCta title={tp('ctaContact')} text={tCta('text')} button={tCta('button')} />
        </>
    );
}
