<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	import SectionHeader from './SectionHeader.svelte';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section id="experience" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
	<SectionHeader index="02" title={content.experienceTitle} />
	<ol class="mt-10">
		{#each content.experience as job (job.role + job.period)}
			<li
				class="grid gap-2 border-t border-white/[0.08] py-8 first:border-t-0 first:pt-2 sm:grid-cols-[11rem_1fr] sm:gap-8"
			>
				<p class="pt-1 font-mono text-xs font-semibold tracking-wider text-rust-400 uppercase">
					{job.period}
				</p>
				<div>
					<h3 class="text-xl font-bold tracking-tight sm:text-2xl">
						{job.role}
						{#if job.org !== '—'}
							<span class="font-medium text-zinc-400">· {job.org}</span>
						{/if}
					</h3>
					<p class="mt-2 max-w-2xl leading-relaxed text-zinc-400">{job.summary}</p>
				</div>
			</li>
		{/each}
	</ol>
</section>
