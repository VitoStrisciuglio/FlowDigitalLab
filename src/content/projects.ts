import type { Locale } from '@/i18n/routing';

/**
 * Portfolio data. Intentionally empty: no invented projects, clients or metrics.
 * Add a real project here and it appears on the home page and /projects.
 */
export interface Project {
    slug: string;
    name: string;
    category: string;
    year?: string;
    url?: string;
    technologies?: string[];
    copy: Record<Locale, { description: string; problem: string; solution: string; results?: string[] }>;
}

export const projects: Project[] = [];
