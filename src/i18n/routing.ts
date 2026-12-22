import { defineRouting } from 'next-intl/routing';

export const locales = ['it', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'it';

/** Slugs of the five service detail pages (identical in both languages). */
export const SERVICE_SLUGS = ['branding', 'web-design', 'development', 'software', 'ai'] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const routing = defineRouting({
    locales,
    defaultLocale,
    localePrefix: 'always',
    localeCookie: false,
    // '/' and unprefixed URLs always resolve to Italian, whatever Accept-Language says:
    // redirects must be deterministic to be served as permanent (see middleware.ts).
    localeDetection: false,
    // hreflang comes from the HTML tags (lib/seo.ts) and the sitemap only. The Link
    // header of next-intl points x-default to unprefixed URLs, which redirect.
    alternateLinks: false,
    // Internal keys are English; Italian URLs keep their original slugs
    // (/it/servizi, /it/progetti, /it/contatti) so existing links keep working.
    pathnames: {
        '/': '/',
        '/services': { it: '/servizi', en: '/services' },
        '/services/[slug]': { it: '/servizi/[slug]', en: '/services/[slug]' },
        '/pricing': { it: '/prezzi', en: '/pricing' },
        '/projects': { it: '/progetti', en: '/projects' },
        '/about': { it: '/chi-siamo', en: '/about' },
        '/contact': { it: '/contatti', en: '/contact' },
        '/blog': '/blog',
        '/blog/[slug]': '/blog/[slug]',
        '/privacy': '/privacy',
        '/terms': '/terms',
        '/cookie': '/cookie',
    },
});
