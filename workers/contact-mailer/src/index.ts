/**
 * Private mailer Worker for the ademr.dev contact form.
 *
 * Pages Functions cannot bind Cloudflare Email Sending directly, so the
 * Pages Function (functions/api/contact.ts) calls this Worker through a
 * service binding (env.MAILER) after validation + spam checks. This Worker
 * has no public route (workers.dev disabled, no custom domain): the service
 * binding is the only way in.
 *
 * Delivery is $0: Cloudflare Email Sending on the Workers Free plan sends
 * free to verified destination addresses in the account. ademr.dev is
 * onboarded as a sending domain and ademr.dev@gmail.com is the verified
 * destination; the send_email binding is additionally locked to that one
 * destination address in wrangler.toml. No API key or secret exists.
 */

interface EmailBinding {
	send(message: {
		from: { email: string; name: string };
		to: string;
		replyTo: string;
		subject: string;
		text: string;
	}): Promise<{ messageId: string }>;
}

interface Env {
	EMAIL: EmailBinding;
}

interface ContactBody {
	name?: unknown;
	email?: unknown;
	kind?: unknown;
	message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const KIND_LABEL: Record<string, string> = {
	job: 'Job opportunity',
	project: 'Project inquiry',
	other: 'Other'
};

function json(body: unknown, status: number): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' }
	});
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

		let body: ContactBody;
		try {
			body = (await request.json()) as ContactBody;
		} catch {
			return json({ ok: false, error: 'invalid-json' }, 400);
		}

		const name = typeof body.name === 'string' ? body.name.trim() : '';
		const email = typeof body.email === 'string' ? body.email.trim() : '';
		const kind = typeof body.kind === 'string' ? body.kind : '';
		const message = typeof body.message === 'string' ? body.message.trim() : '';
		if (
			name.length < 2 ||
			name.length > 200 ||
			!EMAIL_RE.test(email) ||
			!(kind in KIND_LABEL) ||
			message.length < 10 ||
			message.length > 5000
		) {
			return json({ ok: false, error: 'invalid-fields' }, 422);
		}

		try {
			const result = await env.EMAIL.send({
				from: { email: 'contact@ademr.dev', name: 'ademr.dev contact form' },
				to: 'ademr.dev@gmail.com',
				replyTo: email,
				subject: `[ademr.dev] ${KIND_LABEL[kind]} from ${name}`,
				text: [
					`Name: ${name}`,
					`Email: ${email}`,
					`Kind: ${KIND_LABEL[kind]}`,
					'',
					message,
					'',
					'— Sent from the ademr.dev contact form. Reply goes to the sender.'
				].join('\n')
			});
			return json({ ok: true, messageId: result.messageId }, 200);
		} catch (error) {
			const code = error instanceof Error && 'code' in error ? String(error.code) : 'unknown';
			return json({ ok: false, error: 'delivery-failed', code }, 502);
		}
	}
};
