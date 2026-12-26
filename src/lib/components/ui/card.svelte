<script lang="ts">
	import type { Snippet } from 'svelte';
	let { class: className = '', children }: { class?: string; children: Snippet } = $props();
</script>

<article
	class="group relative flex flex-col rounded-2xl border border-white/10 bg-ink-900/80 p-6 transition-colors duration-200 hover:border-rust-500/50 hover:bg-ink-800/80 sm:p-7 {className}"
>
	{@render children()}
</article>
