import type { MetadataRoute } from 'next';
import { routing, SERVICE_SLUGS } from '@/i18n/routing';
import { getAllPosts } from '@/lib/blog';
import { SITE_URL, localizedPath } from '@/lib/seo';

type Href = Parameters<typeof localizedPath>[1];

function entry(href: Href, lastModified?: string, locales: readonly string[] = routing.locales): MetadataRoute.Sitemap {
    const languages = Object.fromEntries(locales.map((l) => [l, `${SITE_URL}${localizedPath(l, href)}`]));
    // Same x-default as the HTML tags: the default-locale URL.
    if (languages[routing.defaultLocale]) languages['x-default'] = languages[routing.defaultLocale];
    return locales.map((locale) => ({
        url: `${SITE_URL}${localizedPath(locale, href)}`,
        ...(lastModified ? { lastModified } : {}),
        alternates: { languages },
    }));
}

export default function sitemap(): MetadataRoute.Sitemap {
    const staticHrefs: Href[] = ['/', '/services', '/pricing', '/projects', '/about', '/contact', '/blog', '/privacy', '/cookie', '/terms'];
    const pages = staticHrefs.flatMap((h) => entry(h));
    const services = SERVICE_SLUGS.flatMap((slug) => entry({ pathname: '/services/[slug]', params: { slug } }));
    const bySlug = new Map<string, { date: string; locales: string[] }>();
    for (const locale of routing.locales) {
        for (const post of getAllPosts(locale)) {
            const cur = bySlug.get(post.slug) ?? { date: post.date, locales: [] };
            cur.locales.push(locale);
            bySlug.set(post.slug, cur);
        }
    }
    const posts = [...bySlug.entries()].flatMap(([slug, { date, locales }]) =>
        entry({ pathname: '/blog/[slug]', params: { slug } }, date, locales),
    );
    return [...pages, ...services, ...posts];
}
