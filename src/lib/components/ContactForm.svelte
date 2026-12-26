<script lang="ts">
	import { onMount } from 'svelte';
	import type { PortfolioContent } from '../content/types';
	import { validateContact, type InquiryKind } from '../domain/contact';
	import SectionHeader from './SectionHeader.svelte';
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

	const labelClass =
		'block font-mono text-[11px] font-semibold tracking-[0.14em] text-zinc-400 uppercase';
	const inputClass =
		'mt-2 w-full rounded-lg border border-white/12 bg-ink-950/70 px-4 py-3 font-sans text-base tracking-normal text-zinc-100 normal-case transition-colors focus:border-rust-400 focus:ring-2 focus:ring-rust-500/30 focus:outline-none';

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

<section id="contact" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
	<div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
		<div>
			<SectionHeader index="04" title={content.contactTitle} intro={content.contactIntro} />
			<p class="mt-8 hidden font-mono text-sm text-zinc-400 lg:block" aria-hidden="true">
				<span class="text-rust-400">❯</span> ./send-message --to ade
			</p>
		</div>

		<form
			class="grid gap-6 rounded-2xl border border-white/10 bg-ink-900/80 p-6 sm:p-8"
			onsubmit={submit}
			novalidate
		>
			<div class="grid gap-6 sm:grid-cols-2">
				<label class={labelClass}>
					{content.form.name}
					<input class={inputClass} bind:value={name} autocomplete="name" required />
				</label>
				<label class={labelClass}>
					{content.form.email}
					<input class={inputClass} type="email" bind:value={email} autocomplete="email" required />
				</label>
			</div>
			<label class={labelClass}>
				{content.form.kind}
				<select class={inputClass} bind:value={kind}>
					<option value="job">{content.form.kindJob}</option>
					<option value="project">{content.form.kindProject}</option>
					<option value="other">{content.form.kindOther}</option>
				</select>
			</label>
			<label class={labelClass}>
				{content.form.message}
				<textarea class="{inputClass} resize-y" rows="6" bind:value={message} required></textarea>
			</label>
			<!-- Honeypot: hidden from humans, bots fill it. -->
			<label class="hidden" aria-hidden="true">
				Website
				<input bind:value={website} tabindex="-1" autocomplete="off" />
			</label>
			<div class="flex flex-col gap-4 sm:flex-row sm:items-center">
				<Button type="submit" disabled={status === 'sending'} class="w-full sm:w-auto">
					{status === 'sending' ? content.form.sending : content.form.send}
					<span aria-hidden="true">→</span>
				</Button>
				<p class="text-xs leading-relaxed text-zinc-400">{content.form.privacy}</p>
			</div>
			{#if status === 'success'}
				<p
					role="status"
					class="rounded-lg border border-signal-400/30 bg-signal-400/10 px-4 py-3 text-sm font-medium text-signal-400"
				>
					{content.form.success}
				</p>
			{:else if status === 'error'}
				<p
					role="alert"
					class="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-300"
				>
					{content.form.error}
				</p>
			{:else if status === 'invalid'}
				<p
					role="alert"
					class="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-300"
				>
					{content.form.invalid}
				</p>
			{/if}
		</form>
	</div>
</section>
