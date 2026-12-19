import { ImageResponse } from 'next/og';
import { SYMBOL } from '@/components/brand/logo-geometry';

export const alt = 'Flow Digital Lab: Digital Creative & Technology Studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Flat monochrome social card: navy field, white symbol and type. No gradients. */
export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0F172A', color: '#FFFFFF', padding: 80, justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', fontSize: 24, letterSpacing: 4, color: '#94A3B8' }}>[ FLOWDIGITALLAB.IT ]</div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>FLOW</div>
                        <div style={{ display: 'flex', fontSize: 46, letterSpacing: 12, marginTop: 8 }}>DIGITAL LAB</div>
                        <div style={{ display: 'flex', fontSize: 26, color: '#94A3B8', marginTop: 36 }}>Digital Creative &amp; Technology Studio</div>
                    </div>
                </div>
                <svg width="360" height="329" viewBox={`0 0 ${SYMBOL.w} ${SYMBOL.h}`} style={{ alignSelf: 'center' }}>
                    <path d={SYMBOL.d} fill="#FFFFFF" fillRule="evenodd" />
                </svg>
            </div>
        ),
        size,
    );
}
