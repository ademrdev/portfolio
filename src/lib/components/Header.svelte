<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type { PortfolioContent } from '../content/types';
	let { content }: { content: PortfolioContent } = $props();
</script>

<header
	class="sticky top-0 z-10 border-b border-zinc-200/70 bg-white/85 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-950/85"
>
	<nav
		class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3 text-sm"
		aria-label="Main"
	>
		<a href={resolve(content.locale === 'id' ? '/' : '/en')} class="font-mono font-semibold">
			ademr<span class="text-emerald-600 dark:text-emerald-400">.dev</span>
		</a>
		<span class="flex-1"></span>
		<a class="hover:underline" href="#projects">{content.nav.projects}</a>
		<a class="hover:underline" href="#experience">{content.nav.experience}</a>
		<a class="hover:underline" href="#skills">{content.nav.skills}</a>
		<a class="hover:underline" href="#contact">{content.nav.contact}</a>
		<a
			class="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
			href={asset('resume.pdf')}
			download
		>
			{content.nav.resume}
		</a>
		<a
			class="hover:underline"
			href={resolve(content.alternateHref as '/' | '/en')}
			hreflang={content.locale === 'id' ? 'en' : 'id'}
		>
			{content.alternateLabel}
		</a>
	</nav>
</header>
