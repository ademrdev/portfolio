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
	<meta name="theme-color" content="#06080a" />
	<meta name="twitter:image" content="https://ademr.dev/og.png" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON-LD built from literals above -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<div class="lab-backdrop" aria-hidden="true"></div>
<a
	href="#main"
	class="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:rounded-lg focus:bg-rust-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-950"
>
	{content.locale === 'id' ? 'Lewati ke konten' : 'Skip to content'}
</a>
<Header {content} />
<main id="main">
	<Hero {content} />
	<Projects {content} />
	<Experience {content} />
	<Skills {content} />
	<ContactForm {content} />
</main>
<footer class="border-t border-white/[0.08]">
	<div
		class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-10 text-sm text-zinc-400 sm:px-8"
	>
		<span class="font-mono text-xs tracking-wide">{content.footer}</span>
		<span class="flex-1"></span>
		<a
			class="font-medium text-zinc-300 transition-colors hover:text-rust-300 focus-visible:outline-2 focus-visible:outline-rust-400"
			href="https://github.com/ademrdev"
			target="_blank"
			rel="noopener noreferrer"
		>
			GitHub @ademrdev <span aria-hidden="true">↗</span>
		</a>
		<a
			class="font-medium text-zinc-300 transition-colors hover:text-rust-300 focus-visible:outline-2 focus-visible:outline-rust-400"
			href={resolve(content.alternateHref as '/' | 'en/')}
		>
			{content.alternateLabel}
		</a>
	</div>
</footer>
