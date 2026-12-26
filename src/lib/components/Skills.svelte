<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	import Badge from './ui/badge.svelte';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section id="skills" class="mx-auto max-w-5xl scroll-mt-20 px-5 py-12">
	<h2 class="text-3xl font-bold tracking-tight">{content.skillsTitle}</h2>
	<div class="mt-8 grid gap-8 sm:grid-cols-2">
		{#each content.skills as group (group.title)}
			<div>
				<h3 class="text-sm font-semibold tracking-wide uppercase">{group.title}</h3>
				<ul class="mt-3 flex flex-wrap gap-1.5">
					{#each group.items as item (item)}
						<li><Badge>{item}</Badge></li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>
