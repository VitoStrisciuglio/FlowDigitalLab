'use client';

import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/seo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { PRIMARY_LINKS, isActive } from './nav-links';
import { useFocusTrap } from './useFocusTrap';

interface MobileMenuProps {
    open: boolean;
    onClose: () => void;
}

/** Per-character split so the label can roll on hover (21st.dev "Immersive Full Screen Navigation"). */
function RollLabel({ label }: { label: string }) {
    return (
        <>
            <span className="sr-only">{label}</span>
            <span className="roll" aria-hidden="true">
                {[...label].map((char, i) => (
                    <span key={i} className="roll-char" style={{ transitionDelay: `${i * 14}ms` }}>
                        {char === ' ' ? ' ' : char}
                    </span>
                ))}
            </span>
        </>
    );
}

/**
 * Full-screen navigation: clip-path wipe, staggered link reveal, focus trap,
 * Escape to close, scroll lock. All motion is CSS (see .menu in site.css)
 * and is reduced to a fade under prefers-reduced-motion.
 */
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
    const t = useTranslations('nav');
    const tFooter = useTranslations('footer');
    const pathname = usePathname();
    const ref = useRef<HTMLDivElement>(null);
    useFocusTrap({ active: open, containerRef: ref, onEscape: onClose });

    const links = [...PRIMARY_LINKS.map((l) => ({ href: l.href, label: t(l.key) })), { href: '/blog' as const, label: t('blog') }];

    return (
        <div
            id="mobile-menu"
            ref={ref}
            className="menu"
            data-open={open}
            role="dialog"
            aria-modal="true"
            aria-label={t('mobileLabel')}
            inert={!open}
        >
            <nav className="menu-nav container" aria-label={t('mobileLabel')}>
                <ul role="list">
                    {links.map((link, i) => (
                        <li key={link.href} style={{ '--i': i } as React.CSSProperties}>
                            <Link
                                href={link.href}
                                onClick={onClose}
                                className="menu-link"
                                aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                            >
                                <span className="menu-index">{String(i + 1).padStart(2, '0')}</span>
                                <RollLabel label={link.label} />
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="menu-foot" style={{ '--i': links.length } as React.CSSProperties}>
                    <div className="menu-contacts">
                        <a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a>
                        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link">Instagram</a>
                        <span className="label">{tFooter('location')}</span>
                    </div>
                    <div className="menu-controls">
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>
                </div>
            </nav>
        </div>
    );
}
