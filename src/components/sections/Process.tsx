import { useTranslations } from 'next-intl';

export default function Process() {
    const t = useTranslations('process');
    const steps = t.raw('steps') as { title: string; text: string }[];

    return (
        <ol className="process" role="list">
            {steps.map((s, i) => (
                <li key={s.title} className="process-step reveal">
                    <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                </li>
            ))}
        </ol>
    );
}
