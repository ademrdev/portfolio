<script lang="ts">
	import type { Snippet } from 'svelte';
	let { children }: { children: Snippet } = $props();
</script>

<span
	class="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] leading-none font-medium tracking-wide text-zinc-300"
>
	{@render children()}
</span>
