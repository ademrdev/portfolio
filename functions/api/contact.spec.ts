import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestPost } from './contact';

/** Local Function tests with a mock webhook — no network, no secrets. */

const valid = {
	name: 'Sari Recruiter',
	email: 'sari@example.com',
	kind: 'job',
	message: 'Halo Ade, kami tertarik dengan profil Anda untuk posisi Rust engineer.',
	website: '',
	elapsedMs: 30_000
};

let ipCounter = 0;
function request(body: unknown, ip = `203.0.113.${++ipCounter}`): Request {
	return new Request('https://ademr.dev/api/contact', {
		method: 'POST',
		headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip },
		body: JSON.stringify(body)
	});
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('POST /api/contact', () => {
	it('forwards a valid submission to the webhook', async () => {
		const fetchMock = vi.fn<typeof fetch>(() =>
			Promise.resolve(new Response('ok', { status: 200 }))
		);
		vi.stubGlobal('fetch', fetchMock);
		const res = await onRequestPost({
			request: request(valid),
			env: { CONTACT_WEBHOOK_URL: 'https://webhook.example/hook' }
		});
		expect(res.status).toBe(200);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const sent = JSON.parse(fetchMock.mock.calls[0][1]?.body as string) as Record<string, unknown>;
		expect(sent).toMatchObject({ name: valid.name, email: valid.email, kind: 'job' });
		expect(sent.website).toBeUndefined();
		expect(sent.elapsedMs).toBeUndefined();
	});

	it('drops honeypot and instant submissions without forwarding', async () => {
		const fetchMock = vi.fn(() => Promise.resolve(new Response('ok', { status: 200 })));
		vi.stubGlobal('fetch', fetchMock);
		const env = { CONTACT_WEBHOOK_URL: 'https://webhook.example/hook' };
		expect(
			(await onRequestPost({ request: request({ ...valid, website: 'x' }), env })).status
		).toBe(200);
		expect(
			(await onRequestPost({ request: request({ ...valid, elapsedMs: 50 }), env })).status
		).toBe(200);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('delivers through the MAILER service binding when present', async () => {
		const mailerFetch = vi.fn((_req: Request) => {
			void _req;
			return Promise.resolve(new Response('{"ok":true}', { status: 200 }));
		});
		const res = await onRequestPost({
			request: request(valid),
			env: { MAILER: { fetch: mailerFetch } }
		});
		expect(res.status).toBe(200);
		expect(mailerFetch).toHaveBeenCalledTimes(1);
		const sent = (await mailerFetch.mock.calls[0][0].json()) as Record<string, unknown>;
		expect(sent).toMatchObject({ name: valid.name, email: valid.email, kind: 'job' });
	});

	it('rejects invalid fields and reports missing webhook honestly', async () => {
		const env = { CONTACT_WEBHOOK_URL: 'https://webhook.example/hook' };
		expect(
			(await onRequestPost({ request: request({ ...valid, email: 'nope' }), env })).status
		).toBe(422);
		expect((await onRequestPost({ request: request(valid), env: {} })).status).toBe(503);
	});

	it('rate-limits one IP after 5 submissions in the window', async () => {
		vi.stubGlobal(
			'fetch',
			vi.fn(() => Promise.resolve(new Response('ok', { status: 200 })))
		);
		const env = { CONTACT_WEBHOOK_URL: 'https://webhook.example/hook' };
		const ip = '198.51.100.7';
		for (let i = 0; i < 5; i++) {
			expect((await onRequestPost({ request: request(valid, ip), env })).status).toBe(200);
		}
		expect((await onRequestPost({ request: request(valid, ip), env })).status).toBe(429);
	});
});
