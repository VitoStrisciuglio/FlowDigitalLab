import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/avif', 'image/webp'],
    },
    async redirects() {
        // The English site used the Italian slugs before localized pathnames.
        return [
            { source: '/en/servizi', destination: '/en/services', permanent: true },
            { source: '/en/servizi/:slug', destination: '/en/services/:slug', permanent: true },
            { source: '/en/progetti', destination: '/en/projects', permanent: true },
            { source: '/en/contatti', destination: '/en/contact', permanent: true },
        ];
    },
};

export default withNextIntl(nextConfig);
