import type { ComponentProps, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';

type Variant = 'primary' | 'secondary';

interface CommonProps {
    variant?: Variant;
    /** Show the trailing arrow that nudges on hover. */
    arrow?: boolean;
    className?: string;
    children: ReactNode;
}

type LinkProps = CommonProps & { href: ComponentProps<typeof Link>['href'] } & Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'>;
type NativeProps = CommonProps & { href?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>;

/** Primary: solid ink → hover transparent + 1px border. Secondary: outline → hover solid. */
export default function Button(props: LinkProps | NativeProps) {
    const { variant = 'primary', arrow = false, className, children, ...rest } = props;
    const cls = `btn btn-${variant}${className ? ` ${className}` : ''}`;
    const content = (
        <>
            {children}
            {arrow && <ArrowUpRight className="btn-icon" aria-hidden="true" />}
        </>
    );

    if ('href' in rest && rest.href !== undefined) {
        return (
            <Link className={cls} {...(rest as Omit<LinkProps, keyof CommonProps>)}>
                {content}
            </Link>
        );
    }
    return (
        <button type="button" className={cls} {...(rest as Omit<NativeProps, keyof CommonProps>)}>
            {content}
        </button>
    );
}
