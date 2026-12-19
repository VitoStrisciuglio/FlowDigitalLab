import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollToTop from '@/components/ScrollToTop';
import { routing, type Locale } from '@/i18n/routing';
import { CONTACT_EMAIL, INSTAGRAM_URL, GITHUB_URL, SITE_NAME, SITE_URL } from '@/lib/seo';
import '../globals.css';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-space-grotesk-loaded', display: 'optional' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter-loaded', display: 'optional' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains-loaded', display: 'optional' });

/** Only /it and /en match this segment; any other first segment falls through to app/global-not-found.tsx. */
export const dynamicParams = false;

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
    metadataBase: new URL('https://www.flowdigitallab.it'),
    title: {
        default: 'Flow Digital Lab',
        template: '%s | Flow Digital Lab',
    },
    applicationName: SITE_NAME,
    formatDetection: { telephone: false },
};

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
        { media: '(prefers-color-scheme: dark)', color: '#09090B' },
    ],
};

const siteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ProfessionalService',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            description: 'Digital Creative & Technology Studio: branding, web design, web development, software and AI.',
            url: SITE_URL,
            logo: `${SITE_URL}/brand/symbol.svg`,
            image: `${SITE_URL}/it/opengraph-image`,
            email: CONTACT_EMAIL,
            telephone: '+393273315926',
            areaServed: 'IT',
            address: { '@type': 'PostalAddress', addressLocality: 'Bari', addressCountry: 'IT' },
            knowsAbout: ['Branding', 'Web Design', 'Web Development', 'Custom Software', 'Digital Strategy', 'AI & Automation'],
            sameAs: [INSTAGRAM_URL, GITHUB_URL],
        },
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            inLanguage: ['it', 'en'],
            publisher: { '@id': `${SITE_URL}/#organization` },
        },
    ],
};

interface LocaleLayoutProps {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as Locale)) {
        notFound();
    }

    setRequestLocale(locale);
    const messages = await getMessages();
    const tCommon = await getTranslations({ locale, namespace: 'common' });

    return (
        <html lang={locale} className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
                />
                <ThemeProvider>
                    <NextIntlClientProvider messages={messages}>
                        <ScrollToTop />
                        <div className="app">
                            <a href="#main" className="skip-link">{tCommon('skipToContent')}</a>
                            <Navbar />
                            <main id="main" className="main-content">{children}</main>
                            <Footer />
                            <WhatsAppButton />
                        </div>
                    </NextIntlClientProvider>
                </ThemeProvider>
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
