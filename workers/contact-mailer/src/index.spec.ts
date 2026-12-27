import { describe, expect, it, vi } from 'vitest';
import worker from './index';

/** Mailer Worker tests with a mock EMAIL binding — no network, no secrets. */

const valid = {
	name: 'Sari Recruiter',
	email: 'sari@example.com',
	kind: 'job',
	message: 'Halo Ade, kami tertarik dengan profil Anda untuk posisi Rust engineer.'
};

function request(body: unknown, method = 'POST'): Request {
	return new Request('https://mailer/send', {
		method,
		headers: { 'content-type': 'application/json' },
		body: method === 'POST' ? JSON.stringify(body) : undefined
	});
}

describe('portfolio-contact-mailer', () => {
	it('sends a valid submission to the verified inbox with reply-to', async () => {
		const send = vi.fn((_msg: unknown) => {
			void _msg;
			return Promise.resolve({ messageId: 'msg-1' });
		});
		const res = await worker.fetch(request(valid), { EMAIL: { send } });
		expect(res.status).toBe(200);
		expect(send).toHaveBeenCalledTimes(1);
		const sent = send.mock.calls[0][0] as {
			from: { email: string };
			to: string;
			replyTo: string;
			subject: string;
			text: string;
		};
		expect(sent.from.email).toBe('contact@ademr.dev');
		expect(sent.to).toBe('ademr.dev@gmail.com');
		expect(sent.replyTo).toBe(valid.email);
		expect(sent.subject).toContain('Job opportunity');
		expect(sent.text).toContain(valid.message);
	});

	it('rejects invalid fields and non-POST without sending', async () => {
		const send = vi.fn(() => Promise.resolve({ messageId: 'msg-1' }));
		const env = { EMAIL: { send } };
		expect((await worker.fetch(request({ ...valid, email: 'nope' }), env)).status).toBe(422);
		expect((await worker.fetch(request(valid, 'GET'), env)).status).toBe(405);
		expect(send).not.toHaveBeenCalled();
	});

	it('reports delivery failure honestly', async () => {
		const send = vi.fn(() => Promise.reject(new Error('restricted')));
		const res = await worker.fetch(request(valid), { EMAIL: { send } });
		expect(res.status).toBe(502);
	});
});
