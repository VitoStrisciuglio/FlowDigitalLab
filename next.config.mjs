import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Content-Security-Policy.
 *
 * script-src keeps 'unsafe-inline' because Next.js (RSC flight payload
 * `self.__next_f.push(...)`, runtime bootstrap) and next-themes (anti-flash
 * theme script) emit inline <script> blocks on statically generated pages, so a
 * build-time CSP cannot know their hashes. 'unsafe-eval' is NOT allowed in
 * production (only in `next dev`, for React refresh).
 * How to remove 'unsafe-inline': generate a per-request nonce in src/middleware.ts
 * (set it in the CSP and the `x-nonce` request header) and render pages
 * dynamically; trade-off: loses static generation/CDN caching of HTML.
 * The JSON-LD blocks are `application/ld+json` data blocks and are not
 * subject to script-src.
 */
const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self'${isDev ? ' ws: wss:' : ''}`,
    "media-src 'self'",
    "manifest-src 'self'",
    "worker-src 'self' blob:",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
    // 2 years, subdomains included. No `preload`: it is a deliberate, hard-to-undo
    // opt-in that needs every subdomain of flowdigitallab.it to be HTTPS-only.
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
    { key: 'Content-Security-Policy', value: csp },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
        key: 'Permissions-Policy',
        value: [
            'accelerometer=()', 'autoplay=()', 'camera=()', 'display-capture=()', 'encrypted-media=()',
            'fullscreen=(self)', 'geolocation=()', 'gyroscope=()', 'magnetometer=()', 'microphone=()',
            'midi=()', 'payment=()', 'picture-in-picture=()', 'publickey-credentials-get=()',
            'screen-wake-lock=()', 'usb=()', 'xr-spatial-tracking=()',
        ].join(', '),
    },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,
    images: {
        formats: ['image/avif', 'image/webp'],
    },
    experimental: {
        // Renders app/global-not-found.tsx for any unmatched URL (e.g. /wp-login.php).
        globalNotFound: true,
    },
    async headers() {
        return [{ source: '/:path*', headers: securityHeaders }];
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
