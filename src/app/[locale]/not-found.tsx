import { getTranslations } from 'next-intl/server';
import { PageHeader, Button } from '@/components/ui';

/**
 * Localized 404. Shown inside the locale layout (navbar, footer, theme), so it
 * follows the site design. Static copy only: it never echoes the requested URL
 * or any internal detail.
 */
export default async function NotFound() {
    const t = await getTranslations('notFound');
    return (
        <PageHeader label={t('label')} title={t('title')} lead={t('lead')}>
            <div className="hero-actions">
                <Button href="/" arrow>{t('home')}</Button>
                <Button href="/contact" variant="secondary">{t('contact')}</Button>
            </div>
        </PageHeader>
    );
}
