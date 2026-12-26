<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	import SectionHeader from './SectionHeader.svelte';
	import Badge from './ui/badge.svelte';
	import Card from './ui/card.svelte';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section id="projects" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
	<SectionHeader index="01" title={content.projectsTitle} intro={content.projectsIntro} />
	<div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
		{#each content.projects as project, i (project.name)}
			<!-- First project is the featured proof piece: wider, larger type. -->
			<Card class={i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}>
				<div class="flex items-start justify-between gap-4">
					<span class="font-mono text-xs font-semibold text-zinc-400" aria-hidden="true">
						{String(i + 1).padStart(2, '0')}
					</span>
					{#if project.confidential}
						<span
							class="rounded-md border border-rust-500/40 bg-rust-500/10 px-2 py-1 font-mono text-[11px] leading-none font-semibold tracking-wider text-rust-300 uppercase"
						>
							NDA
						</span>
					{/if}
				</div>
				<h3 class="mt-4 font-bold tracking-tight {i === 0 ? 'text-3xl' : 'text-xl'}">
					{project.name}
				</h3>
				<p class="mt-1.5 font-medium text-rust-400">{project.tagline}</p>
				<p
					class="mt-3 flex-1 leading-relaxed text-zinc-400 {i === 0
						? 'max-w-xl text-base'
						: 'text-sm'}"
				>
					{project.description}
				</p>
				<ul class="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
					{#each project.stack as item (item)}
						<li><Badge>{item}</Badge></li>
					{/each}
				</ul>
				{#if project.href}
					<!-- External project URL from content data; resolve() is for internal routes. -->
					<a
						class="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-rust-400/60 hover:text-rust-300 focus-visible:outline-2 focus-visible:outline-rust-400"
						href={project.href}
						target="_blank"
						rel="noopener noreferrer"
					>
						{content.viewProject}
						<span aria-hidden="true">↗</span>
					</a>
				{:else if project.confidential}
					<p class="mt-6 flex min-h-11 items-center text-sm text-zinc-400 italic">
						{content.confidentialNote}
					</p>
				{/if}
			</Card>
		{/each}
	</div>
</section>
