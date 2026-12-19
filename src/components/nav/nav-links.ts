/** Primary navigation, in display order. `key` maps to messages `nav.*`. */
export const PRIMARY_LINKS = [
    { href: '/', key: 'home' },
    { href: '/services', key: 'services' },
    { href: '/pricing', key: 'pricing' },
    { href: '/projects', key: 'projects' },
    { href: '/about', key: 'about' },
    { href: '/contact', key: 'contact' },
] as const;

export type NavKey = (typeof PRIMARY_LINKS)[number]['key'] | 'blog';

export function isActive(pathname: string, href: string): boolean {
    return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}
