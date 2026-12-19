'use client';

import { useParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const pathname = usePathname();
    const router = useRouter();
    const params = useParams();
    const t = useTranslations('language');

    const switchTo = (next: Locale) => {
        // Dynamic routes (/services/[slug], /blog/[slug]) need their params carried over.
        router.replace({ pathname, params } as never, { locale: next });
    };

    return (
        <div className="lang-switcher" role="group" aria-label={t('switchLabel')}>
            {routing.locales.map((loc) => (
                <button
                    key={loc}
                    type="button"
                    className="lang-option"
                    onClick={() => switchTo(loc)}
                    aria-pressed={loc === locale}
                    aria-label={t(loc)}
                    lang={loc}
                >
                    {loc}
                </button>
            ))}
        </div>
    );
}
