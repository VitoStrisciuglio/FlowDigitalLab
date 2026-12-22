import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const handleI18n = createMiddleware(routing);

export default function middleware(request: NextRequest) {
    const response = handleI18n(request);
    // next-intl redirects with 307. Ours ('/' -> '/it', unprefixed or wrong-language
    // slugs -> localized URL) never vary, so search engines should get a 308.
    const location = response.headers.get('location');
    return response.status === 307 && location ? NextResponse.redirect(location, 308) : response;
}

export const config = {
    // Skip API routes, Next internals and static files.
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
