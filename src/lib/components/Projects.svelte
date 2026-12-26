<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	import Badge from './ui/badge.svelte';
	import Card from './ui/card.svelte';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section id="projects" class="mx-auto max-w-5xl scroll-mt-20 px-5 py-12">
	<h2 class="text-3xl font-bold tracking-tight">{content.projectsTitle}</h2>
	<p class="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">{content.projectsIntro}</p>
	<div class="mt-8 grid gap-5 sm:grid-cols-2">
		{#each content.projects as project (project.name)}
			<Card>
				<h3 class="text-lg font-semibold">{project.name}</h3>
				<p class="mt-0.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
					{project.tagline}
				</p>
				<p class="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
					{project.description}
				</p>
				<ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
					{#each project.stack as item (item)}
						<li><Badge>{item}</Badge></li>
					{/each}
				</ul>
				{#if project.href}
					<!-- External project URL from content data; resolve() is for internal routes. -->
					<a
						class="mt-4 inline-block text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
						href={project.href}
						target="_blank"
						rel="noopener noreferrer"
					>
						{content.viewProject} →
					</a>
				{:else if project.confidential}
					<p class="mt-4 text-sm text-zinc-500 italic">{content.confidentialNote}</p>
				{/if}
			</Card>
		{/each}
	</div>
</section>
