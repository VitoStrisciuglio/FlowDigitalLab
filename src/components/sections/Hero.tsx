import { useTranslations } from 'next-intl';
import FlowMark from '@/components/brand/FlowMark';
import Button from '@/components/ui/Button';
import Label from '@/components/ui/Label';

export default function Hero() {
    const t = useTranslations('hero');
    const disciplines = t.raw('disciplines') as string[];

    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="container hero-grid">
                <Label className="hero-label">{t('label')}</Label>

                <h1 id="hero-title" className="hero-title">
                    <span className="hero-line">{t('line1')}</span>
                    <span className="hero-line">{t('line2')}</span>
                    <span className="hero-line">{t('line3')}</span>
                </h1>

                <div className="hero-mark">
                    <FlowMark />
                </div>

                <div className="hero-body">
                    <p className="hero-sub">{t('subtitle')}</p>
                    <div className="hero-actions">
                        <Button href="/contact" arrow>{t('ctaPrimary')}</Button>
                        <Button href="/services" variant="secondary">{t('ctaSecondary')}</Button>
                    </div>
                </div>
            </div>

            <div className="container">
                <ul className="hero-disciplines" role="list" aria-label={t('disciplinesLabel')}>
                    {disciplines.map((d, i) => (
                        <li key={d}>
                            <span className="label label-num">{String(i + 1).padStart(2, '0')}</span>
                            <span>{d}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
