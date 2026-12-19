import type { Metadata } from 'next';
import { Clock, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CONTACT_EMAIL, INSTAGRAM_URL, WHATSAPP_NUMBER, buildMetadata } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';
import { PageHeader } from '@/components/ui';

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'contactPage' });
    return buildMetadata({ locale, href: '/contact', title: t('seoTitle'), description: t('seoDescription') });
}

export default async function ContactPage({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'contactPage' });
    const tCommon = await getTranslations({ locale, namespace: 'common' });
    const hours = t.raw('hours') as string[];
    const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(tCommon('whatsappMessage'))}`;

    const methods = [
        { icon: <Mail size={18} aria-hidden="true" />, label: t('methods.email'), text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
        { icon: <MessageCircle size={18} aria-hidden="true" />, label: t('methods.whatsapp'), text: 'WhatsApp', href: whatsapp },
        { icon: <Instagram size={18} aria-hidden="true" />, label: t('methods.instagram'), text: '@flow_digital.lab', href: INSTAGRAM_URL },
    ];

    return (
        <>
            <PageHeader label={t('label')} title={t('title')} lead={t('lead')} />
            <section className="page-block">
                <div className="container contact-grid">
                    <div className="contact-form">
                        <ContactForm />
                    </div>
                    <aside className="contact-aside" aria-labelledby="direct-title">
                        <h2 id="direct-title" className="label">{t('directTitle')}</h2>
                        <ul role="list" className="contact-methods">
                            {methods.map((m) => (
                                <li key={m.label}>
                                    <a href={m.href} {...(m.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                                        {m.icon}
                                        <span><span className="label">{m.label}</span><span className="contact-value">{m.text}</span></span>
                                    </a>
                                </li>
                            ))}
                            <li>
                                <div>
                                    <MapPin size={18} aria-hidden="true" />
                                    <span><span className="label">{t('methods.location')}</span><span className="contact-value">{t('methods.locationValue')}</span></span>
                                </div>
                            </li>
                        </ul>
                        <div className="contact-hours">
                            <h3 className="label"><Clock size={14} aria-hidden="true" /> {t('hoursTitle')}</h3>
                            <ul role="list">{hours.map((h) => <li key={h}>{h}</li>)}</ul>
                        </div>
                    </aside>
                </div>
            </section>
        </>
    );
}
