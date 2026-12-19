'use client';

import { MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { WHATSAPP_NUMBER } from '@/lib/seo';

/** Floating WhatsApp shortcut. Monochrome: follows the button tokens, no brand green. */
export default function WhatsAppButton() {
    const t = useTranslations('common');
    const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t('whatsappMessage'))}`;

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="fab" aria-label={t('whatsappCta')}>
            <MessageCircle size={22} aria-hidden="true" />
        </a>
    );
}
