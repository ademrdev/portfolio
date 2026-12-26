<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	import Button from './ui/button.svelte';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section class="mx-auto max-w-5xl px-5 pt-16 pb-14">
	<p class="font-mono text-sm text-emerald-700 dark:text-emerald-400">❯ {content.hero.role}</p>
	<h1 class="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
		Ade Muhamad Ramdani
	</h1>
	<p class="mt-4 max-w-3xl text-2xl font-medium text-balance text-zinc-800 dark:text-zinc-200">
		{content.hero.headline}
	</p>
	<p class="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{content.hero.sub}</p>
	<p class="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium">
		<span class="inline-flex items-center gap-2">
			<span class="size-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
			{content.hero.availability}
		</span>
		<span aria-hidden="true" class="text-zinc-400">·</span>
		<span>{content.hero.location}</span>
	</p>
	<div class="mt-7 flex flex-wrap gap-3">
		<Button href="#projects">{content.hero.ctaProjects}</Button>
		<Button href="#contact" variant="outline">{content.hero.ctaContact}</Button>
		<Button href="/resume.pdf" variant="outline">{content.nav.resume}</Button>
	</div>
	<dl class="mt-12 grid max-w-2xl grid-cols-3 gap-6">
		{#each content.hero.stats as stat (stat.label)}
			<div>
				<dt class="sr-only">{stat.label}</dt>
				<dd class="text-3xl font-bold">{stat.value}</dd>
				<dd class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{stat.label}</dd>
			</div>
		{/each}
	</dl>
</section>
