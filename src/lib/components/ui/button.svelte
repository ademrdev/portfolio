<script lang="ts">
	// shadcn-svelte-style primitive, hand-kept minimal (selective adoption:
	// no bits-ui dependency until a component actually needs it — KISS/YAGNI).
	import type { Snippet } from 'svelte';

	interface Props {
		href?: string;
		variant?: 'default' | 'outline';
		type?: 'button' | 'submit';
		disabled?: boolean;
		children: Snippet;
	}

	let { href, variant = 'default', type = 'button', disabled = false, children }: Props = $props();

	const base =
		'inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';
	const styles = {
		default:
			'bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300',
		outline:
			'border border-zinc-300 bg-transparent hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800'
	};
</script>

{#if href}
	<a {href} class="{base} {styles[variant]}">{@render children()}</a>
{:else}
	<button {type} {disabled} class="{base} {styles[variant]}">{@render children()}</button>
{/if}
