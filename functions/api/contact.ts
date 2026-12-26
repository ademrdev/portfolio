/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Validates the submission, drops honeypot spam silently, and forwards to
 * CONTACT_WEBHOOK_URL (set in the Cloudflare Pages project settings — never
 * commit the value). Without the env var it returns 503 so the UI shows its
 * error state instead of pretending the message was delivered.
 * No public email/phone is exposed anywhere on the site.
 */

interface Env {
	CONTACT_WEBHOOK_URL?: string;
}

interface ContactBody {
	name?: unknown;
	email?: unknown;
	kind?: unknown;
	message?: unknown;
	website?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body: unknown, status: number): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' }
	});
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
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

	if (website) return json({ ok: true }, 200); // honeypot: pretend success
	if (
		name.length < 2 ||
		!EMAIL_RE.test(email) ||
		!['job', 'project', 'other'].includes(kind) ||
		message.length < 10 ||
		message.length > 5000
	) {
		return json({ ok: false, error: 'invalid-fields' }, 422);
	}

	const webhook = context.env.CONTACT_WEBHOOK_URL;
	if (!webhook) return json({ ok: false, error: 'not-configured' }, 503);

	const res = await fetch(webhook, {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ name, email, kind, message, source: 'ademr.dev contact form' })
	});
	if (!res.ok) return json({ ok: false, error: 'delivery-failed' }, 502);
	return json({ ok: true }, 200);
}
