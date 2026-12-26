import type { PortfolioContent } from './types';

/** English locale, served at `/en/`. Mirrors id.ts structure exactly. */
export const en: PortfolioContent = {
	locale: 'en',
	metaTitle: 'Ade Muhamad Ramdani — Software Engineer & IoT Specialist',
	metaDescription:
		'Software engineer specializing in Rust, embedded systems, IoT, and full-stack development. 6+ years building production-grade systems from firmware to backends. Available for full-time and freelance work.',
	nav: {
		projects: 'Projects',
		experience: 'Experience',
		skills: 'Skills',
		contact: 'Contact',
		resume: 'Download Resume'
	},
	hero: {
		role: 'Software Engineer & IoT Specialist',
		headline: 'I build systems from firmware to backend.',
		sub: 'Specializing in Rust, embedded systems, IoT, and full-stack development — production-grade systems that are reliable, measurable, and maintainable.',
		availability: 'Available for full-time roles and freelance projects',
		location: 'Kuningan, West Java, Indonesia',
		ctaProjects: 'View projects',
		ctaContact: 'Contact me',
		stats: [
			{ value: '6+', label: 'years of experience' },
			{ value: '10+', label: 'projects shipped' },
			{ value: 'Rust', label: 'primary systems language' }
		]
	},
	projectsTitle: 'Selected projects',
	projectsIntro:
		'A mix of client work (partly confidential, details available on request) and open source.',
	confidentialNote: 'Confidential — details available on request',
	viewProject: 'View project',
	projects: [
		{
			name: 'Relora',
			tagline: 'Async Rust ORM for PostgreSQL & SQLite',
			description:
				'An async Rust ORM with a type-safe API for PostgreSQL and SQLite, designed to keep queries explicit and performance predictable.',
			stack: ['Rust', 'PostgreSQL', 'SQLite', 'Async'],
			href: 'https://github.com/ademrdev/relora',
			confidential: false
		},
		{
			name: 'Viswork',
			tagline: 'B2G platform (confidential)',
			description:
				'A system built for government-institution needs. Scope, architecture, and outcomes can be discussed in a closed session.',
			stack: ['Rust', 'Backend', 'IoT'],
			href: null,
			confidential: true
		},
		{
			name: 'MyRTS',
			tagline: 'B2G system (confidential)',
			description:
				'An operational platform for an institutional client. Technical details available on request with client approval.',
			stack: ['Full-stack', 'Backend', 'Data'],
			href: null,
			confidential: true
		},
		{
			name: 'otel-rs',
			tagline: 'Observability for Rust services',
			description:
				'Open-source tooling around OpenTelemetry in the Rust ecosystem — tracing and metrics without giving up performance.',
			stack: ['Rust', 'OpenTelemetry', 'Observability'],
			href: null, // no public repo under ademrdev (verified 2026-12-26); do not link to profile
			confidential: false
		},
		{
			name: 'dotling',
			tagline: 'Dotfiles management',
			description:
				'Open-source utility for managing development-environment configuration declaratively and reproducibly.',
			stack: ['Rust', 'CLI', 'DevTools'],
			href: null, // no public repo under ademrdev (verified 2026-12-26); do not link to profile
			confidential: false
		},
		{
			name: 'flakeenv',
			tagline: 'Nix-flake dev environments',
			description:
				'Tooling for reproducible development environments with Nix flakes — one command, the same environment on every machine.',
			stack: ['Nix', 'DevTools', 'Reproducibility'],
			href: null, // no public repo under ademrdev (verified 2026-12-26); do not link to profile
			confidential: false
		}
	],
	experienceTitle: 'Experience',
	experience: [
		{
			role: 'Chief Technology Officer',
			org: 'PT Sans Athan Group',
			period: 'Jan 2025 — Apr 2026',
			summary:
				'Led technology direction and product delivery: system architecture, stack decisions, and team engineering quality.'
		},
		{
			role: 'Rust Engineer',
			org: '—',
			period: 'Sep 2024 — Dec 2024',
			summary:
				'Built high-performance backend services and systems in Rust, including data integration and observability.'
		},
		{
			role: 'Freelance Software Engineer',
			org: 'Various clients',
			period: '2020 — 2024',
			summary:
				'Shipped 10+ client projects: full-stack applications, IoT/embedded systems, and internal tooling from concept to production.'
		}
	],
	skillsTitle: 'Skills',
	skills: [
		{
			title: 'Systems & Embedded',
			items: ['Rust', 'Embedded Linux', 'IoT', 'GPIO / I²C', 'Firmware']
		},
		{
			title: 'Backend & Data',
			items: ['PostgreSQL', 'SQLite', 'API design', 'Async systems', 'Docker']
		},
		{ title: 'Frontend', items: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'WebRTC'] },
		{ title: 'Platform & Tools', items: ['Nix / NixOS', 'Linux', 'CI/CD', 'OpenTelemetry', 'Git'] }
	],
	contactTitle: 'Contact',
	contactIntro:
		'Have a role or a project in mind? Send a message through this form — I read every message that comes in.',
	form: {
		name: 'Name',
		email: 'Your email',
		kind: 'Inquiry type',
		kindJob: 'Job opportunity',
		kindProject: 'Project / freelance',
		kindOther: 'Other',
		message: 'Message',
		send: 'Send message',
		sending: 'Sending…',
		success: 'Thank you — your message was sent. I will reply to your email.',
		error: 'Sending failed. Please try again shortly.',
		invalid: 'Please check the form (name, valid email, message of at least 10 characters).',
		privacy:
			'Privacy: your name, email, and message are used only to reply to this inquiry. They are not sold, used for a newsletter, or shared with anyone else.'
	},
	footer: 'Ade Muhamad Ramdani — Kuningan, West Java, Indonesia',
	alternateLabel: 'Bahasa Indonesia',
	alternateHref: '/'
};
