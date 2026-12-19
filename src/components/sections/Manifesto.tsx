import { useTranslations } from 'next-intl';
import Label from '@/components/ui/Label';

export default function Manifesto() {
    const t = useTranslations('manifesto');
    const pillars = t.raw('pillars') as { title: string; text: string }[];

    return (
        <section className="section" aria-labelledby="manifesto-title">
            <div className="container manifesto">
                <Label index="00" className="manifesto-label">{t('label')}</Label>
                <h2 id="manifesto-title" className="manifesto-title reveal">{t('title')}</h2>
                <p className="manifesto-text reveal">{t('text')}</p>
                <ul className="pillars" role="list">
                    {pillars.map((p, i) => (
                        <li key={p.title} className="pillar reveal">
                            <Label index={String(i + 1).padStart(2, '0')}>{p.title}</Label>
                            <p>{p.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
