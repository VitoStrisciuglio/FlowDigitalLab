import { z } from 'zod';

export const PROJECT_TYPES = ['branding', 'web-design', 'development', 'software', 'ai', 'other'] as const;
export const BUDGETS = ['lt-3k', '3k-8k', '8k-20k', 'gt-20k', 'tbd'] as const;

/**
 * Shared by the form (frontend validation) and /api/contact (backend validation).
 * Error messages are translation keys under contactPage.form.validation.*
 */
export const contactSchema = z.object({
    name: z.string().trim().min(2, { message: 'nameMin' }).max(120, { message: 'nameMin' }),
    email: z.string().trim().max(200, { message: 'emailInvalid' }).email({ message: 'emailInvalid' }),
    company: z.string().trim().max(160).optional(),
    projectType: z.enum(PROJECT_TYPES, { message: 'typeRequired' }),
    budget: z.enum(BUDGETS).or(z.literal('')).optional(),
    message: z.string().trim().min(20, { message: 'messageMin' }).max(5000, { message: 'messageMin' }),
    privacy: z.literal(true, { message: 'privacyRequired' }),
});

export type ContactInput = z.infer<typeof contactSchema>;
