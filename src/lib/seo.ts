import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

export const SITE_URL = 'https://www.flowdigitallab.it';
export const SITE_NAME = 'Flow Digital Lab';
export const CONTACT_EMAIL = 'info@flowdigitallab.it';
export const PEC_EMAIL = 'vito.stri@pec.cloud';
export const WHATSAPP_NUMBER = '393273315926';
export const INSTAGRAM_URL = 'https://instagram.com/flow_digital.lab';
export const GITHUB_URL = 'https://github.com/flowdigitallab';

const OG_LOCALE: Record<string, string> = { it: 'it_IT', en: 'en_US' };

type Href = Parameters<typeof getPathname>[0]['href'];

/** Localized path (with locale prefix) for a canonical route. */
export function localizedPath(locale: string, href: Href): string {
    return getPathname({ locale: locale as Locale, href });
}

interface BuildMetadataInput {
    locale: string;
    /** Canonical route key, e.g. '/services' or { pathname: '/blog/[slug]', params: { slug } }. */
    href: Href;
    title: string;
    description?: string;
    type?: 'website' | 'article';
    publishedTime?: string;
    image?: string;
}

/** Canonical, hreflang, OpenGraph and Twitter metadata for one localized page. */
export function buildMetadata({ locale, href, title, description, type = 'website', publishedTime, image }: BuildMetadataInput): Metadata {
    const languages: Record<string, string> = {};
    for (const l of routing.locales) languages[l] = localizedPath(l, href);
    languages['x-default'] = localizedPath(routing.defaultLocale, href);
    const url = localizedPath(locale, href);

    return {
        title,
        description,
        alternates: { canonical: url, languages },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            locale: OG_LOCALE[locale],
            type,
            ...(publishedTime ? { publishedTime } : {}),
            ...(image ? { images: [image] } : {}),
        },
        twitter: { card: 'summary_large_image', title, description, ...(image ? { images: [image] } : {}) },
    };
}
