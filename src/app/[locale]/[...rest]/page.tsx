import { notFound } from 'next/navigation';

/**
 * Catch-all so that unknown URLs under a valid locale (e.g. /it/foo) render the
 * localized not-found page inside the locale layout, with a real 404 status.
 */
export default function CatchAll() {
    notFound();
}
