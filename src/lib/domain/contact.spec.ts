import { describe, expect, it } from 'vitest';
import { isSpam, validateContact, type ContactInput } from './contact';

const valid: ContactInput = {
	name: 'Sari Recruiter',
	email: 'sari@example.com',
	kind: 'job',
	message: 'Halo Ade, kami tertarik dengan profil Anda untuk posisi Rust engineer.',
	elapsedMs: 30_000
};

describe('validateContact', () => {
	it('accepts a valid submission', () => {
		expect(validateContact(valid)).toEqual([]);
	});

	it('rejects short name, bad email, short message', () => {
		const errors = validateContact({ ...valid, name: 'A', email: 'nope', message: 'hi' });
		expect(errors).toContain('name');
		expect(errors).toContain('email');
		expect(errors).toContain('message');
	});

	it('rejects unknown inquiry kind', () => {
		// @ts-expect-error deliberately invalid kind
		expect(validateContact({ ...valid, kind: 'spam' })).toContain('kind');
	});
});

describe('isSpam', () => {
	it('flags filled honeypot', () => {
		expect(isSpam(valid)).toBe(false);
		expect(isSpam({ ...valid, website: 'http://spam.example' })).toBe(true);
	});

	it('flags instant or missing time-trap submissions', () => {
		expect(isSpam({ ...valid, elapsedMs: 100 })).toBe(true);
		expect(isSpam({ ...valid, elapsedMs: undefined })).toBe(true);
	});
});
