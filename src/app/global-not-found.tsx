import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: '404 | Flow Digital Lab',
    robots: { index: false, follow: false },
};

/**
 * 404 for URLs that match no route at all (outside any locale, e.g. /wp-login.php
 * or /file.php: the i18n middleware skips paths with a file extension).
 * It has no locale context, so it is bilingual and fully static.
 */
export default function GlobalNotFound() {
    return (
        <html lang="it">
            <body>
                <main className="page-header">
                    <div className="container page-header-grid">
                        <p className="label">404</p>
                        <h1 className="page-header-title">Pagina non trovata · Page not found</h1>
                        <p className="page-header-lead">
                            L&apos;indirizzo non esiste o è stato spostato. / The address does not exist or has moved.
                        </p>
                        <div className="hero-actions">
                            <a className="btn btn-primary" href="/it">Home · IT</a>{' '}
                            <a className="btn btn-secondary" href="/en">Home · EN</a>
                        </div>
                    </div>
                </main>
            </body>
        </html>
    );
}
