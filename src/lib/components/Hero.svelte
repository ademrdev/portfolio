<script lang="ts">
	import type { PortfolioContent } from '../content/types';
	import Button from './ui/button.svelte';
	let { content }: { content: PortfolioContent } = $props();
</script>

<section class="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-20 lg:pt-24">
	<div class="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
		<div>
			<p
				class="inline-flex items-center gap-2.5 rounded-full border border-signal-400/30 bg-signal-400/10 py-1.5 pr-4 pl-3 text-[13px] font-medium text-zinc-200"
			>
				<span class="relative flex size-2" aria-hidden="true">
					<span
						class="absolute inline-flex size-full animate-ping rounded-full bg-signal-400 opacity-60"
					></span>
					<span class="relative inline-flex size-2 rounded-full bg-signal-400"></span>
				</span>
				{content.hero.availability}
			</p>

			<h1
				class="mt-7 text-[2.75rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl"
			>
				Ade Muhamad<br />Ramdani<span class="text-rust-500" aria-hidden="true">.</span>
			</h1>
			<p class="mt-5 font-mono text-sm font-semibold tracking-[0.18em] text-rust-400 uppercase">
				{content.hero.role}
			</p>
			<p
				class="mt-5 max-w-xl text-xl leading-snug font-medium text-balance text-zinc-100 sm:text-2xl"
			>
				{content.hero.headline}
			</p>
			<p class="mt-4 max-w-xl leading-relaxed text-zinc-400">{content.hero.sub}</p>
			<p class="mt-5 flex items-center gap-2 text-sm text-zinc-400">
				<svg
					class="size-4 shrink-0 text-rust-400"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
				>
					<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
					<circle cx="12" cy="10" r="3" />
				</svg>
				{content.hero.location}
			</p>

			<div class="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
				<Button href="#projects" class="w-full sm:w-auto">
					{content.hero.ctaProjects}
					<span aria-hidden="true">↓</span>
				</Button>
				<Button href="#contact" variant="outline" class="w-full sm:w-auto">
					{content.hero.ctaContact}
				</Button>
				<Button
					href={content.locale === 'id' ? '/resume-id.pdf' : '/resume.pdf'}
					variant="ghost"
					class="w-full sm:w-auto"
				>
					{content.nav.resume}
					<span aria-hidden="true">↗</span>
				</Button>
			</div>
		</div>

		<!-- Terminal status panel: identity texture, not a boot gate. The
		     same facts are in the prose beside it, so it is decorative. -->
		<div
			class="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.8)]"
			aria-hidden="true"
		>
			<div class="flex items-center gap-2 border-b border-white/[0.08] bg-white/[0.03] px-5 py-3">
				<span class="size-2.5 rounded-full bg-zinc-700"></span>
				<span class="size-2.5 rounded-full bg-zinc-700"></span>
				<span class="size-2.5 rounded-full bg-rust-500"></span>
				<span class="ml-3 font-mono text-xs text-zinc-400">ade@ademr.dev — zsh</span>
			</div>
			<div class="space-y-3.5 px-5 py-6 font-mono text-[13px] leading-relaxed sm:text-sm">
				<p><span class="text-rust-400">❯</span> <span class="text-zinc-100">whoami</span></p>
				<p class="pl-5 text-zinc-400">ade.muhamad.ramdani</p>
				<p><span class="text-rust-400">❯</span> <span class="text-zinc-100">cat stack.txt</span></p>
				<p class="pl-5 text-zinc-400">
					rust · embedded · iot<br />backend · full-stack · nix
				</p>
				<p>
					<span class="text-rust-400">❯</span>
					<span class="text-zinc-100">systemctl status ade</span>
				</p>
				<p class="pl-5 text-zinc-400">
					<span class="text-signal-400">● active</span> — {content.hero.availability}
				</p>
				<p>
					<span class="text-rust-400">❯</span>
					<span class="term-cursor ml-1 inline-block h-4 w-2 translate-y-0.5 bg-rust-400"></span>
				</p>
			</div>
		</div>
	</div>

	<dl
		class="mt-16 grid grid-cols-3 divide-x divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-ink-900/60"
	>
		{#each content.hero.stats as stat (stat.label)}
			<div class="px-4 py-6 text-center sm:px-8 sm:py-8 sm:text-left">
				<dt class="sr-only">{stat.label}</dt>
				<dd class="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
					{stat.value}
				</dd>
				<dd class="mt-1.5 font-mono text-[11px] tracking-wider text-zinc-400 uppercase sm:text-xs">
					{stat.label}
				</dd>
			</div>
		{/each}
	</dl>
</section>
