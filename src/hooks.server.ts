import type { Handle } from '@sveltejs/kit/hooks';

/** Set <html lang> per locale during prerender (id primary, en under /en/). */
export const handle: Handle = ({ event, resolve }) => {
	const lang = event.url.pathname.startsWith('/en') ? 'en' : 'id';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
