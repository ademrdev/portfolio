<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type { PortfolioContent } from '../content/types';
	let { content }: { content: PortfolioContent } = $props();

	const linkClass =
		'rounded-md px-2.5 py-2 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-rust-400';
</script>

<header class="sticky top-0 z-20 border-b border-white/[0.08] bg-ink-950/80 backdrop-blur-md">
	<nav
		class="mx-auto flex max-w-6xl items-center gap-1 px-5 py-3 text-sm sm:gap-2 sm:px-8"
		aria-label="Main"
	>
		<a
			href={resolve(content.locale === 'id' ? '/' : 'en/')}
			class="mr-2 font-mono text-base font-bold tracking-tight whitespace-nowrap focus-visible:outline-2 focus-visible:outline-rust-400"
		>
			<span class="text-rust-400" aria-hidden="true">~/</span>ademr<span class="text-rust-400">
				.dev
			</span>
		</a>
		<span class="flex-1"></span>
		<!-- Section links hide on small screens: the page is one scroll, and
		     Resume + language are the actions that must stay reachable. -->
		<div class="hidden items-center gap-1 md:flex">
			<a class={linkClass} href="#projects">{content.nav.projects}</a>
			<a class={linkClass} href="#experience">{content.nav.experience}</a>
			<a class={linkClass} href="#skills">{content.nav.skills}</a>
			<a class={linkClass} href="#contact">{content.nav.contact}</a>
		</div>
		<a
			class="rounded-lg border border-rust-500/50 px-3.5 py-2 font-semibold whitespace-nowrap text-rust-300 transition-colors hover:bg-rust-500 hover:text-ink-950 focus-visible:outline-2 focus-visible:outline-rust-400"
			href={asset(content.locale === 'id' ? 'resume-id.pdf' : 'resume.pdf')}
			download
		>
			{content.nav.resume}
		</a>
		<a
			class="{linkClass} font-mono text-xs font-semibold tracking-wider uppercase"
			href={resolve(content.alternateHref as '/' | 'en/')}
			hreflang={content.locale === 'id' ? 'en' : 'id'}
			aria-label={content.alternateLabel}
		>
			{content.locale === 'id' ? 'EN' : 'ID'}
		</a>
	</nav>
</header>
