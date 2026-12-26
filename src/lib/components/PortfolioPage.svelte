<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PortfolioContent } from '../content/types';
	import ContactForm from './ContactForm.svelte';
	import Experience from './Experience.svelte';
	import Header from './Header.svelte';
	import Hero from './Hero.svelte';
	import Projects from './Projects.svelte';
	import Skills from './Skills.svelte';

	let { content }: { content: PortfolioContent } = $props();

	const canonical = $derived(
		content.locale === 'id' ? 'https://ademr.dev/' : 'https://ademr.dev/en/'
	);
	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: 'Ade Muhamad Ramdani',
			jobTitle: 'Software Engineer & IoT Specialist',
			url: 'https://ademr.dev/',
			sameAs: ['https://github.com/ademrdev'],
			address: { '@type': 'PostalAddress', addressLocality: 'Kuningan', addressCountry: 'ID' },
			knowsAbout: ['Rust', 'Embedded Systems', 'IoT', 'Full-Stack Development']
		})
	);
</script>

<svelte:head>
	<title>{content.metaTitle}</title>
	<meta name="description" content={content.metaDescription} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" hreflang="id" href="https://ademr.dev/" />
	<link rel="alternate" hreflang="en" href="https://ademr.dev/en/" />
	<link rel="alternate" hreflang="x-default" href="https://ademr.dev/" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={content.metaTitle} />
	<meta property="og:description" content={content.metaDescription} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content={content.locale === 'id' ? 'id_ID' : 'en_US'} />
	<meta property="og:image" content="https://ademr.dev/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Ade Muhamad Ramdani — Software Engineer & IoT Specialist, Kuningan, Indonesia"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://ademr.dev/og.png" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON-LD built from literals above -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<Header {content} />
<main>
	<Hero {content} />
	<Projects {content} />
	<Experience {content} />
	<Skills {content} />
	<ContactForm {content} />
</main>
<footer class="border-t border-zinc-200 py-8 dark:border-zinc-800">
	<div
		class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-5 text-sm text-zinc-600 dark:text-zinc-400"
	>
		<span>{content.footer}</span>
		<span class="flex-1"></span>
		<a
			class="hover:underline"
			href="https://github.com/ademrdev"
			target="_blank"
			rel="noopener noreferrer"
		>
			GitHub @ademrdev
		</a>
		<a class="hover:underline" href={resolve(content.alternateHref as '/' | 'en/')}>
			{content.alternateLabel}
		</a>
	</div>
</footer>
