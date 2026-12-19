import { HORIZONTAL, SYMBOL, VERTICAL } from './logo-geometry';

type LogoVariant = 'horizontal' | 'vertical' | 'symbol';

interface LogoProps {
    variant?: LogoVariant;
    /** Rendered height in px (width follows the aspect ratio). */
    height?: number;
    className?: string;
    title?: string;
}

/**
 * Flow Digital Lab logo. Flat, single colour, driven by `currentColor`:
 * --ink-primary gives #0F172A in light mode and #FFFFFF in dark mode.
 * Geometry lives in logo-geometry.ts and must not be redrawn.
 */
export default function Logo({ variant = 'horizontal', height = 32, className, title = 'Flow Digital Lab' }: LogoProps) {
    const g = variant === 'horizontal' ? HORIZONTAL : variant === 'vertical' ? VERTICAL : SYMBOL;
    const wordmark = variant === 'horizontal' ? HORIZONTAL.wordmark : VERTICAL.wordmark;
    const width = Math.round((g.w / g.h) * height * 100) / 100;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${g.w} ${g.h}`}
            width={width}
            height={height}
            role="img"
            aria-label={title}
            className={className}
            fill="currentColor"
            focusable="false"
        >
            {variant === 'symbol' ? (
                <path fillRule="evenodd" d={SYMBOL.d} />
            ) : (
                <>
                    <path
                        fillRule="evenodd"
                        d={SYMBOL.d}
                        transform={
                            variant === 'vertical'
                                ? `translate(${VERTICAL.symbolX} 0) scale(${VERTICAL.symbolScale})`
                                : `scale(${HORIZONTAL.symbolScale})`
                        }
                    />
                    {variant === 'horizontal' && (
                        <rect x={HORIZONTAL.rule.x} y={0} width={HORIZONTAL.rule.w} height={HORIZONTAL.rule.h} />
                    )}
                    <path d={wordmark} />
                </>
            )}
        </svg>
    );
}
