<script lang="ts">
	// shadcn-svelte-style primitive, hand-kept minimal (selective adoption:
	// no bits-ui dependency until a component actually needs it — KISS/YAGNI).
	import type { Snippet } from 'svelte';

	interface Props {
		href?: string;
		variant?: 'default' | 'outline' | 'ghost';
		type?: 'button' | 'submit';
		disabled?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		href,
		variant = 'default',
		type = 'button',
		disabled = false,
		class: className = '',
		children
	}: Props = $props();

	const base =
		'inline-flex min-h-11 shrink-0 items-center whitespace-nowrap justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-400 disabled:pointer-events-none disabled:opacity-50';
	const styles = {
		default:
			'bg-rust-500 text-ink-950 shadow-[0_8px_30px_-8px_rgb(249_109_59/0.55)] hover:bg-rust-400 active:translate-y-px',
		outline:
			'border border-white/15 bg-white/[0.03] text-zinc-100 hover:border-rust-400/60 hover:bg-white/[0.06] active:translate-y-px',
		ghost: 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
	};
</script>

{#if href}
	<a {href} class="{base} {styles[variant]} {className}">{@render children()}</a>
{:else}
	<button {type} {disabled} class="{base} {styles[variant]} {className}">
		{@render children()}
	</button>
{/if}
