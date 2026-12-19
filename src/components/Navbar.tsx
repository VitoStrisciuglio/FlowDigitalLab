'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import Logo from '@/components/brand/Logo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import Button from '@/components/ui/Button';
import MobileMenu from '@/components/nav/MobileMenu';
import { PRIMARY_LINKS, isActive } from '@/components/nav/nav-links';

/**
 * Sticky header: hides while scrolling down, returns on scroll up, so it
 * only takes space when needed. Desktop shows inline links; below 1024px
 * the burger opens the full-screen menu.
 */
export default function Navbar() {
    const t = useTranslations('nav');
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const lastY = useRef(0);

    // Close the menu on navigation.
    useEffect(() => setOpen(false), [pathname]);

    // Lock page scroll while the menu is open.
    useEffect(() => {
        document.documentElement.style.overflow = open ? 'hidden' : '';
        return () => {
            document.documentElement.style.overflow = '';
        };
    }, [open]);

    useEffect(() => {
        let frame = 0;
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const y = window.scrollY;
                const delta = y - lastY.current;
                if (Math.abs(delta) > 6) {
                    setHidden(y > 160 && delta > 0);
                    lastY.current = y;
                }
            });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <>
            <header className="site-header" data-hidden={hidden && !open} data-menu-open={open}>
                <div className="container nav-inner">
                    <Link href="/" className="nav-logo" aria-label="Flow Digital Lab — Home">
                        <Logo variant="horizontal" height={38} title="Flow Digital Lab" />
                    </Link>

                    <nav className="nav-links" aria-label={t('mainLabel')}>
                        <ul role="list">
                            {PRIMARY_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="nav-link"
                                        aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                                    >
                                        {t(link.key)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="nav-actions">
                        <div className="nav-desktop-only">
                            <LanguageSwitcher />
                            <ThemeToggle />
                            <Button href="/contact" className="nav-cta">{t('cta')}</Button>
                        </div>
                        <button
                            type="button"
                            className="nav-burger"
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? t('close') : t('menu')}
                            onClick={() => setOpen((v) => !v)}
                        >
                            <span className="burger-bar" />
                            <span className="burger-bar" />
                        </button>
                    </div>
                </div>
            </header>
            <MobileMenu open={open} onClose={() => setOpen(false)} />
        </>
    );
}
