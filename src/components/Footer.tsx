import { Github, Instagram, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CONTACT_EMAIL, GITHUB_URL, INSTAGRAM_URL, PEC_EMAIL } from '@/lib/seo';
import Logo from '@/components/brand/Logo';
import { PRIMARY_LINKS } from '@/components/nav/nav-links';

export default function Footer() {
    const t = useTranslations('footer');
    const tNav = useTranslations('nav');
    const tServices = useTranslations('services');
    const services = tServices.raw('items') as { slug: 'branding' | 'web-design' | 'development' | 'software' | 'ai'; title: string }[];
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="container">
                <p className="footer-tagline">{t('tagline')}</p>

                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link href="/" aria-label="Flow Digital Lab — Home">
                            <Logo variant="horizontal" height={44} />
                        </Link>
                        <p>{t('description')}</p>
                        <div className="footer-social">
                            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} aria-hidden="true" /></a>
                            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} aria-hidden="true" /></a>
                            <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email"><Mail size={18} aria-hidden="true" /></a>
                        </div>
                    </div>

                    <nav aria-label={t('navHeading')}>
                        <h2 className="label footer-heading">{t('navHeading')}</h2>
                        <ul role="list">
                            {PRIMARY_LINKS.map((l) => (
                                <li key={l.href}><Link href={l.href} className="link">{tNav(l.key)}</Link></li>
                            ))}
                            <li><Link href="/blog" className="link">{tNav('blog')}</Link></li>
                        </ul>
                    </nav>

                    <nav aria-label={t('servicesHeading')}>
                        <h2 className="label footer-heading">{t('servicesHeading')}</h2>
                        <ul role="list">
                            {services.map((s) => (
                                <li key={s.slug}>
                                    <Link href={{ pathname: '/services/[slug]', params: { slug: s.slug } }} className="link">{s.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="label footer-heading">{t('contactHeading')}</h2>
                        <ul role="list">
                            <li><a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a></li>
                            <li><a href={`mailto:${PEC_EMAIL}`} className="link">{t('pec')}: {PEC_EMAIL}</a></li>
                            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link">@flow_digital.lab</a></li>
                            <li><span>{t('location')}</span></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {year} Flow Digital Lab {t('owner')}. {t('rights')}</p>
                    <ul role="list" aria-label={t('legalHeading')}>
                        <li><Link href="/privacy" className="link">{t('privacy')}</Link></li>
                        <li><Link href="/cookie" className="link">{t('cookie')}</Link></li>
                        <li><Link href="/terms" className="link">{t('terms')}</Link></li>
                        <li><Link href={{ pathname: '/pricing', hash: 'contract' }} className="link">{t('contract')}</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
