<script lang="ts">
	import { onMount } from 'svelte';
	import type { PortfolioContent } from '../content/types';
	import { validateContact, type InquiryKind } from '../domain/contact';
	import Button from './ui/button.svelte';

	let { content }: { content: PortfolioContent } = $props();

	let name = $state('');
	let email = $state('');
	let kind = $state<InquiryKind>('job');
	let message = $state('');
	let website = $state(''); // honeypot
	let status = $state<'idle' | 'sending' | 'success' | 'error' | 'invalid'>('idle');
	// Time trap: bots submit instantly. Set on mount (not prerender) so the
	// elapsed time the server checks is real.
	let mountedAt = 0;
	onMount(() => {
		mountedAt = Date.now();
	});

	const inputClass =
		'mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900';

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		const input = { name, email, kind, message, website, elapsedMs: Date.now() - mountedAt };
		if (validateContact(input).length > 0) {
			status = 'invalid';
			return;
		}
		status = 'sending';
		try {
			const res = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(input)
			});
			status = res.ok ? 'success' : 'error';
			if (res.ok) {
				name = email = message = website = '';
			}
		} catch {
			status = 'error';
		}
	}
</script>

<section id="contact" class="mx-auto max-w-5xl scroll-mt-20 px-5 py-12">
	<h2 class="text-3xl font-bold tracking-tight">{content.contactTitle}</h2>
	<p class="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">{content.contactIntro}</p>

	<form class="mt-8 grid max-w-xl gap-5" onsubmit={submit} novalidate>
		<label class="block text-sm font-medium">
			{content.form.name}
			<input class={inputClass} bind:value={name} autocomplete="name" required />
		</label>
		<label class="block text-sm font-medium">
			{content.form.email}
			<input class={inputClass} type="email" bind:value={email} autocomplete="email" required />
		</label>
		<label class="block text-sm font-medium">
			{content.form.kind}
			<select class={inputClass} bind:value={kind}>
				<option value="job">{content.form.kindJob}</option>
				<option value="project">{content.form.kindProject}</option>
				<option value="other">{content.form.kindOther}</option>
			</select>
		</label>
		<label class="block text-sm font-medium">
			{content.form.message}
			<textarea class={inputClass} rows="6" bind:value={message} required></textarea>
		</label>
		<!-- Honeypot: hidden from humans, bots fill it. -->
		<label class="hidden" aria-hidden="true">
			Website
			<input bind:value={website} tabindex="-1" autocomplete="off" />
		</label>
		<div>
			<Button type="submit" disabled={status === 'sending'}>
				{status === 'sending' ? content.form.sending : content.form.send}
			</Button>
		</div>
		<p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{content.form.privacy}</p>
		{#if status === 'success'}
			<p role="status" class="text-sm font-medium text-emerald-700 dark:text-emerald-400">
				{content.form.success}
			</p>
		{:else if status === 'error'}
			<p role="alert" class="text-sm font-medium text-red-600 dark:text-red-400">
				{content.form.error}
			</p>
		{:else if status === 'invalid'}
			<p role="alert" class="text-sm font-medium text-red-600 dark:text-red-400">
				{content.form.invalid}
			</p>
		{/if}
	</form>
</section>
