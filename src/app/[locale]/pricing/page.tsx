import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Check, ArrowUpRight } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { renderBold } from '@/lib/renderBold';
import { Link } from '@/i18n/navigation';
import FinalCta from '@/components/sections/FinalCta';
import { Card, PageHeader, Section } from '@/components/ui';

interface PageProps {
    params: Promise<{ locale: string }>;
}

interface Plan {
    name: string;
    tagline: string;
    setup: string;
    monthly: string;
    featured?: boolean;
    features: string[];
    maintenanceFeatures: string[];
}

interface ContractSection {
    heading: string;
    body: string;
    list?: string[];
    footer?: string;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'pricingPage' });
    return buildMetadata({ locale, href: '/pricing', title: t('seoTitle'), description: t('seoDescription') });
}

export default async function PricingPage({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'pricingPage' });
    const plans = t.raw('plans') as Plan[];
    const notes = t.raw('notes') as string[];
    const sections = t.raw('contract.sections') as ContractSection[];

    return (
        <>
            <PageHeader label={t('label')} title={t('title')} lead={t('lead')} />

            <Section id="packages" index="01" label={t('plansLabel')} title={t('plansTitle')} intro={t('plansIntro')}>
                <div className="pricing-grid">
                    {plans.map((plan) => (
                        <Card as="article" key={plan.name} className={`plan${plan.featured ? ' plan-featured' : ''}`}>
                            <h3 className="plan-name">{plan.name}</h3>
                            <p className="plan-tagline">{plan.tagline}</p>

                            <div className="plan-price">
                                <span className="label">{t('setup')}</span>
                                <p className="plan-amount">
                                    <span className="plan-currency">€</span>{plan.setup}
                                    <span className="plan-unit">{t('oneOff')}</span>
                                </p>
                            </div>

                            <h4 className="label plan-subhead">{t('includes')}</h4>
                            <ul className="plan-list" role="list">
                                {plan.features.map((f) => (
                                    <li key={f}><Check size={16} aria-hidden="true" />{f}</li>
                                ))}
                            </ul>

                            <div className="plan-price plan-price-maint">
                                <span className="label">{t('maintenance')}</span>
                                <p className="plan-amount plan-amount-sm">
                                    <span className="plan-currency">€</span>{plan.monthly}
                                    <span className="plan-unit">{t('perMonth')}</span>
                                </p>
                            </div>
                            <ul className="plan-list" role="list" aria-label={t('maintenanceIncludes')}>
                                {plan.maintenanceFeatures.map((f) => (
                                    <li key={f}><Check size={16} aria-hidden="true" />{f}</li>
                                ))}
                            </ul>

                            <Link href="/contact" className="btn btn-primary plan-cta">
                                {t('cta')}
                                <ArrowUpRight className="btn-icon" aria-hidden="true" />
                            </Link>
                        </Card>
                    ))}
                </div>

                <aside className="pricing-notes" aria-labelledby="pricing-notes-title">
                    <h3 id="pricing-notes-title" className="label">{t('notesTitle')}</h3>
                    <ul role="list">
                        {notes.map((n) => (
                            <li key={n}>{n}</li>
                        ))}
                    </ul>
                </aside>
            </Section>

            <Section id="contract" index="02" label={t('contract.label')} title={t('contract.title')} intro={t('contract.intro')}>
                <p className="legal-date contract-updated">{t('contract.updated')}</p>
                <div className="legal-sections contract-sections">
                    {sections.map((section) => (
                        <article className="legal-section" key={section.heading}>
                            <h3>{section.heading}</h3>
                            <p>{renderBold(section.body)}</p>
                            {section.list && (
                                <ul>
                                    {section.list.map((item) => (
                                        <li key={item}>{renderBold(item)}</li>
                                    ))}
                                </ul>
                            )}
                            {section.footer && <p>{renderBold(section.footer)}</p>}
                        </article>
                    ))}
                    <div className="contact-box">
                        <p>
                            {t('contract.contactNote')}{' '}
                            <a href={`mailto:${t('contract.email')}`}>{t('contract.email')}</a>{' · PEC '}
                            <a href={`mailto:${t('contract.pec')}`}>{t('contract.pec')}</a>
                        </p>
                    </div>
                </div>
            </Section>

            <FinalCta title={<>{t('ctaTitle1')}<br />{t('ctaTitle2')}</>} text={t('ctaText')} button={t('cta')} />
        </>
    );
}
