/** Contact-form domain rules, shared by the UI and unit tests.
 * The Pages Function (functions/api/contact.ts) re-validates server-side;
 * never trust the client alone. */

export type InquiryKind = 'job' | 'project' | 'other';

export interface ContactInput {
	name: string;
	email: string;
	kind: InquiryKind;
	message: string;
	/** Honeypot: real users leave this empty. */
	website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns a list of invalid field names; empty list means valid. */
export function validateContact(input: ContactInput): string[] {
	const errors: string[] = [];
	if (input.name.trim().length < 2) errors.push('name');
	if (!EMAIL_RE.test(input.email.trim())) errors.push('email');
	if (!['job', 'project', 'other'].includes(input.kind)) errors.push('kind');
	if (input.message.trim().length < 10) errors.push('message');
	if (input.message.length > 5000) errors.push('message');
	return errors;
}

/** True when the honeypot suggests a bot submission. */
export function isSpam(input: ContactInput): boolean {
	return Boolean(input.website && input.website.trim().length > 0);
}
