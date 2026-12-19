import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { checkBotId } from 'botid/server';
import { contactSchema } from '@/lib/contact-schema';

/**
 * Contact endpoint (Vercel serverless function). Validates input, applies
 * three anti-spam layers and forwards the request by email through Resend
 * (RESEND_API_KEY) or, if it is not configured, SMTP (SMTP_HOST/PORT/USER/PASS).
 * It never reports success unless Resend accepted the message.
 *
 * Anti-spam: (1) hidden honeypot field, (2) minimum fill time, (3) per-IP
 * rate limit. The limiter is in-memory, so it is best-effort on serverless
 * (per warm instance); put Vercel Firewall / Turnstile in front for more.
 */

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 5000;
const MAX_IP_KEY_LENGTH = 64;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
    const now = Date.now();
    const key = ip.slice(0, MAX_IP_KEY_LENGTH);
    const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_PER_WINDOW) {
        hits.delete(key);
        hits.set(key, recent);
        return true;
    }
    recent.push(now);
    // Re-insert so Map order reflects recency (oldest first).
    hits.delete(key);
    hits.set(key, recent);
    if (hits.size > MAX_TRACKED_IPS) {
        for (const [k, v] of hits) {
            if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
        }
        // Hard cap: evict least-recently-seen entries if expiry alone was not enough.
        while (hits.size > MAX_TRACKED_IPS) {
            const oldest = hits.keys().next().value;
            if (oldest === undefined) break;
            hits.delete(oldest);
        }
    }
    return false;
}

interface OutgoingMail {
    to: string;
    subject: string;
    html: string;
    replyTo?: string;
}

interface Mailer {
    to: string;
    send: (mail: OutgoingMail) => Promise<void>;
}

/**
 * Resend is preferred when RESEND_API_KEY is set; SMTP is the fallback. Returns null when neither is configured.
 * The sender must be the authenticated SMTP user.
 */
function createMailer(): Mailer | null {
    const to = process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL || 'vitostri89@gmail.com';
    const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;

    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
        const resend = new Resend(apiKey);
        const from = process.env.CONTACT_FROM_EMAIL || 'Flow Digital Lab <onboarding@resend.dev>';
        return {
            to,
            send: async (mail) => {
                const { error } = await resend.emails.send({ from, ...mail });
                if (error) throw new Error(error.message);
            },
        };
    }

    if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
        const port = Number(process.env.SMTP_PORT) || 465;
        const transport = nodemailer.createTransport({
            host: SMTP_HOST,
            port,
            secure: port === 465,
            auth: { user: SMTP_USER, pass: SMTP_PASS },
        });
        const from = process.env.CONTACT_FROM_EMAIL || `"Flow Digital Lab" <${SMTP_USER}>`;
        return { to, send: async (mail) => { await transport.sendMail({ from, ...mail }); } };
    }

    return null;
}

const escapeHtml = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#475569;vertical-align:top;font-size:13px;text-transform:uppercase;letter-spacing:.06em">${label}</td><td style="padding:6px 0;color:#0F172A">${value}</td></tr>`;

const MAX_BODY_BYTES = 16 * 1024;

/**
 * Every response is JSON, never cached, and carries no CORS headers: the
 * endpoint is same-origin only (browsers block cross-origin reads by default).
 * Error bodies are generic codes; they never echo input or internal details.
 */
function respond(body: Record<string, unknown>, status: number, headers: Record<string, string> = {}) {
    return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

export async function POST(request: Request) {
    // Vercel BotID: invisible challenge solved by the browser; rejects automated clients.
    // Fail closed: if the check cannot run or errors (e.g. no BotID token on a direct request), reject.
    try {
        const verification = await checkBotId();
        if (verification.isBot) return respond({ code: 'forbidden' }, 403);
    } catch (error) {
        console.error('BotID check failed:', error instanceof Error ? error.message : 'unknown error');
        return respond({ code: 'forbidden' }, 403);
    }

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (rateLimited(ip)) {
        return respond({ code: 'rate_limited' }, 429, { 'Retry-After': String(WINDOW_MS / 1000) });
    }

    const declaredLength = Number(request.headers.get('content-length'));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
        return respond({ code: 'payload_too_large' }, 413);
    }

    let body: Record<string, unknown>;
    try {
        const raw = await request.text();
        if (raw.length > MAX_BODY_BYTES) return respond({ code: 'payload_too_large' }, 413);
        const json: unknown = JSON.parse(raw);
        // Reject null, arrays and primitives: only a JSON object is a valid body.
        if (typeof json !== 'object' || json === null || Array.isArray(json)) {
            return respond({ code: 'invalid_input' }, 400);
        }
        body = json as Record<string, unknown>;
    } catch {
        return respond({ code: 'invalid_json' }, 400);
    }

    // Honeypot: bots fill every field. Pretend success, send nothing.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
        return respond({ ok: true }, 200);
    }

    const startedAt = Number(body.startedAt);
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
        return respond({ code: 'too_fast' }, 400);
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
        return respond({ code: 'invalid_input' }, 400);
    }

    const { name, email, company, projectType, budget, message } = parsed.data;
    const mailer = createMailer();
    if (!mailer) {
        console.error('No mail transport configured: set SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY');
        return respond({ code: 'not_configured' }, 503);
    }

    const subject = `Nuova richiesta da ${name.replace(/[\r\n]+/g, ' ')} [${projectType}]`;
    const html = `<div style="font-family:Arial,sans-serif;max-width:640px;padding:24px;color:#0F172A">
            <h2 style="margin:0 0 16px">Nuova richiesta dal sito</h2>
            <table style="border-collapse:collapse">
              ${row('Nome', escapeHtml(name))}
              ${row('Email', escapeHtml(email))}
              ${row('Azienda', company ? escapeHtml(company) : '-')}
              ${row('Progetto', escapeHtml(projectType))}
              ${row('Budget', budget ? escapeHtml(budget) : '-')}
            </table>
            <hr style="border:0;border-top:1px solid #E2E8F0;margin:20px 0" />
            <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
          </div>`;

    try {
        await mailer.send({ to: mailer.to, replyTo: email, subject, html });
    } catch (error) {
        console.error('Contact email was not sent:', error);
        return respond({ code: 'send_failed' }, 502);
    }

    // Courtesy confirmation. A failure here must not fail the request.
    try {
        await mailer.send({
            to: email,
            subject: 'Abbiamo ricevuto la tua richiesta - Flow Digital Lab',
            html: `<div style="font-family:Arial,sans-serif;max-width:560px;padding:32px;background:#0F172A;color:#FFFFFF">
            <h1 style="margin:0 0 20px;font-size:20px;letter-spacing:.02em">FLOW DIGITAL LAB</h1>
            <p style="line-height:1.6;color:#CBD5E1">Grazie per averci scritto. Ti rispondiamo entro 24 ore.</p>
          </div>`,
        });
    } catch (error) {
        console.warn('Confirmation email not sent:', error);
    }

    return respond({ ok: true }, 200);
}

/** Any other method: 405 with an Allow header and a generic JSON body. */
function methodNotAllowed() {
    return respond({ code: 'method_not_allowed' }, 405, { Allow: 'POST, OPTIONS' });
}
export const GET = methodNotAllowed;
export const HEAD = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;

/** Preflight/discovery: advertise the allowed methods only; no Access-Control-* headers (same-origin only). */
export function OPTIONS() {
    return new Response(null, { status: 204, headers: { Allow: 'POST, OPTIONS', 'Cache-Control': 'no-store' } });
}
