<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	import SectionHeader from './SectionHeader.svelte';
	import Badge from './ui/badge.svelte';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section id="skills" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
	<SectionHeader index="03" title={content.skillsTitle} />
	<div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
		{#each content.skills as group, i (group.title)}
			<div
				class="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-6 transition-colors hover:border-white/20"
			>
				<p class="font-mono text-xs font-semibold text-zinc-400" aria-hidden="true">
					{String(i + 1).padStart(2, '0')}
				</p>
				<h3 class="mt-3 text-base font-bold tracking-tight">{group.title}</h3>
				<ul class="mt-4 flex flex-wrap gap-1.5">
					{#each group.items as item (item)}
						<li><Badge>{item}</Badge></li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>
