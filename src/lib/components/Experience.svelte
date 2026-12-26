<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section id="experience" class="mx-auto max-w-5xl scroll-mt-20 px-5 py-12">
	<h2 class="text-3xl font-bold tracking-tight">{content.experienceTitle}</h2>
	<ol class="mt-8 space-y-8 border-l border-zinc-200 pl-6 dark:border-zinc-800">
		{#each content.experience as job (job.role + job.period)}
			<li class="relative">
				<span
					class="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-emerald-500"
					aria-hidden="true"
				></span>
				<p class="font-mono text-xs tracking-wide text-zinc-500 uppercase">{job.period}</p>
				<h3 class="mt-1 text-lg font-semibold">
					{job.role}{#if job.org !== '—'}<span class="font-normal text-zinc-600 dark:text-zinc-400">
							· {job.org}
						</span>{/if}
				</h3>
				<p class="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
					{job.summary}
				</p>
			</li>
		{/each}
	</ol>
</section>
