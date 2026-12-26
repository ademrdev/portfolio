<script lang="ts">
	// Numbered section heading: mono index + display title + hairline rule.
	// Keeps every section scannable in the same rhythm for recruiters.
	let { index, title, intro }: { index: string; title: string; intro?: string } = $props();
</script>

<div class="flex items-baseline gap-4">
	<span class="font-mono text-sm font-semibold text-rust-400" aria-hidden="true">{index}</span>
	<h2 class="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
	<span
		class="hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent sm:block"
		aria-hidden="true"
	></span>
</div>
{#if intro}
	<p class="mt-3 max-w-2xl leading-relaxed text-zinc-400">{intro}</p>
{/if}
