/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Validates the submission, drops spam silently (honeypot + time trap),
 * rate-limits per IP, and delivers through the MAILER service binding to
 * the private portfolio-contact-mailer Worker (workers/contact-mailer),
 * which sends via Cloudflare Email Sending to Ade's verified inbox — $0,
 * no API key or secret. CONTACT_WEBHOOK_URL remains a fallback if the
 * binding is absent. With neither configured it returns 503 so the UI
 * shows its error state instead of pretending delivery happened.
 *
 * Spam layers (KISS, no third-party captcha by default):
 * 1. Honeypot field real users never fill.
 * 2. Time trap: submissions faster than MIN_FILL_MS after form mount, or
 *    without a plausible elapsed time, are dropped as bots.
 * 3. Per-IP rate limit (best-effort, isolate-local memory — Cloudflare may
 *    run several isolates, so treat this as a brake, not a guarantee).
 * If abuse still gets through, add Cloudflare Turnstile (free) and verify
 * its token here before forwarding; see README.
 */

interface Env {
	/** Service binding to the private portfolio-contact-mailer Worker. */
	MAILER?: { fetch(request: Request): Promise<Response> };
	/** Optional fallback webhook; never commit its value. */
	CONTACT_WEBHOOK_URL?: string;
}

interface ContactBody {
	name?: unknown;
	email?: unknown;
	kind?: unknown;
	message?: unknown;
	website?: unknown;
	elapsedMs?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 3000;
const MAX_FILL_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

/** Isolate-local rate-limit buckets: ip -> submission timestamps. */
const buckets = new Map<string, number[]>();

function json(body: unknown, status: number): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' }
	});
}

/** True when this IP exceeded RATE_LIMIT submissions in the window. */
function rateLimited(ip: string, now: number): boolean {
	const recent = (buckets.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
	if (recent.length >= RATE_LIMIT) {
		buckets.set(ip, recent);
		return true;
	}
	recent.push(now);
	buckets.set(ip, recent);
	return false;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
	const ip = context.request.headers.get('cf-connecting-ip') ?? 'unknown';
	if (rateLimited(ip, Date.now())) {
		return json({ ok: false, error: 'rate-limited' }, 429);
	}

	let body: ContactBody;
	try {
		body = (await context.request.json()) as ContactBody;
	} catch {
		return json({ ok: false, error: 'invalid-json' }, 400);
	}

	const name = typeof body.name === 'string' ? body.name.trim() : '';
	const email = typeof body.email === 'string' ? body.email.trim() : '';
	const kind = typeof body.kind === 'string' ? body.kind : '';
	const message = typeof body.message === 'string' ? body.message.trim() : '';
	const website = typeof body.website === 'string' ? body.website.trim() : '';
	const elapsedMs = typeof body.elapsedMs === 'number' ? body.elapsedMs : NaN;

	// Spam: pretend success so bots learn nothing.
	if (website) return json({ ok: true }, 200);
	if (!Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS || elapsedMs > MAX_FILL_MS) {
		return json({ ok: true }, 200);
	}
	if (
		name.length < 2 ||
		!EMAIL_RE.test(email) ||
		!['job', 'project', 'other'].includes(kind) ||
		message.length < 10 ||
		message.length > 5000
	) {
		return json({ ok: false, error: 'invalid-fields' }, 422);
	}

	const payload = JSON.stringify({ name, email, kind, message, source: 'ademr.dev contact form' });
	const init = { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload };

	if (context.env.MAILER) {
		const res = await context.env.MAILER.fetch(new Request('https://mailer/send', init));
		if (!res.ok) {
			const detail = (await res.json().catch(() => null)) as { code?: unknown } | null;
			const code = typeof detail?.code === 'string' ? detail.code : 'unknown';
			return json({ ok: false, error: 'delivery-failed', code }, 502);
		}
		return json({ ok: true }, 200);
	}

	const webhook = context.env.CONTACT_WEBHOOK_URL;
	if (!webhook) return json({ ok: false, error: 'not-configured' }, 503);

	const res = await fetch(webhook, init);
	if (!res.ok) return json({ ok: false, error: 'delivery-failed' }, 502);
	return json({ ok: true }, 200);
}
