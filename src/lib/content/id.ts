import type { PortfolioContent } from './types';

/** Bahasa Indonesia — primary locale, served at `/`. */
export const id: PortfolioContent = {
	locale: 'id',
	metaTitle: 'Ade Muhamad Ramdani — Software Engineer & Spesialis IoT',
	metaDescription:
		'Software engineer spesialisasi Rust, embedded systems, IoT, dan full-stack. 6+ tahun membangun sistem production-grade dari firmware hingga backend. Terbuka untuk kerja full-time dan proyek freelance.',
	nav: {
		projects: 'Proyek',
		experience: 'Pengalaman',
		skills: 'Keahlian',
		contact: 'Kontak',
		resume: 'Unduh Resume'
	},
	hero: {
		role: 'Software Engineer & IoT Specialist',
		headline: 'Saya membangun sistem dari firmware hingga backend.',
		sub: 'Spesialisasi Rust, embedded systems, IoT, dan pengembangan full-stack — sistem production-grade yang andal, terukur, dan mudah dirawat.',
		availability: 'Terbuka untuk peluang full-time dan proyek freelance',
		location: 'Kuningan, Jawa Barat, Indonesia',
		ctaProjects: 'Lihat proyek',
		ctaContact: 'Hubungi saya',
		stats: [
			{ value: '6+', label: 'tahun pengalaman' },
			{ value: '10+', label: 'proyek terkirim' },
			{ value: 'Rust', label: 'bahasa utama sistem' }
		]
	},
	projectsTitle: 'Proyek pilihan',
	projectsIntro:
		'Kombinasi proyek klien (sebagian rahasia, detail tersedia atas permintaan) dan open source.',
	confidentialNote: 'Detail rahasia — tersedia atas permintaan',
	viewProject: 'Lihat proyek',
	projects: [
		{
			name: 'Relora',
			tagline: 'Async ORM Rust untuk PostgreSQL & SQLite',
			description:
				'ORM asinkron berbasis Rust dengan API type-safe untuk PostgreSQL dan SQLite, dirancang agar query tetap eksplisit dan performa dapat diprediksi.',
			stack: ['Rust', 'PostgreSQL', 'SQLite', 'Async'],
			href: 'https://github.com/ademrdev/relora',
			confidential: false
		},
		{
			name: 'Viswork',
			tagline: 'Platform B2G (rahasia)',
			description:
				'Sistem untuk kebutuhan instansi pemerintah. Cakupan, arsitektur, dan hasil dapat dibahas dalam sesi tertutup.',
			stack: ['Rust', 'Backend', 'IoT'],
			href: null,
			confidential: true
		},
		{
			name: 'MyRTS',
			tagline: 'Sistem B2G (rahasia)',
			description:
				'Platform operasional untuk klien instansi. Detail teknis tersedia atas permintaan dengan persetujuan klien.',
			stack: ['Full-stack', 'Backend', 'Data'],
			href: null,
			confidential: true
		},
		{
			name: 'otel-rs',
			tagline: 'Observability untuk layanan Rust',
			description:
				'Tooling open source seputar OpenTelemetry di ekosistem Rust — tracing dan metrik tanpa mengorbankan performa.',
			stack: ['Rust', 'OpenTelemetry', 'Observability'],
			href: null, // no public repo under ademrdev (verified 2026-12-26); do not link to profile
			confidential: false
		},
		{
			name: 'dotling',
			tagline: 'Manajemen dotfiles',
			description:
				'Utilitas open source untuk mengelola konfigurasi lingkungan pengembangan secara deklaratif dan dapat direproduksi.',
			stack: ['Rust', 'CLI', 'DevTools'],
			href: null, // no public repo under ademrdev (verified 2026-12-26); do not link to profile
			confidential: false
		},
		{
			name: 'flakeenv',
			tagline: 'Lingkungan dev berbasis Nix flakes',
			description:
				'Tooling untuk lingkungan pengembangan yang reproduksibel dengan Nix flakes — satu perintah, lingkungan yang sama di semua mesin.',
			stack: ['Nix', 'DevTools', 'Reproducibility'],
			href: null, // no public repo under ademrdev (verified 2026-12-26); do not link to profile
			confidential: false
		}
	],
	experienceTitle: 'Pengalaman',
	experience: [
		{
			role: 'Chief Technology Officer',
			org: 'PT Sans Athan Group',
			period: 'Jan 2025 — Apr 2026',
			summary:
				'Memimpin arah teknologi dan pengiriman produk: arsitektur sistem, keputusan stack, dan kualitas engineering tim.'
		},
		{
			role: 'Rust Engineer',
			org: '—',
			period: 'Sep 2024 — Des 2024',
			summary:
				'Membangun layanan backend dan sistem berperforma tinggi dengan Rust, termasuk integrasi data dan observability.'
		},
		{
			role: 'Freelance Software Engineer',
			org: 'Klien beragam',
			period: '2020 — 2024',
			summary:
				'Mengirim 10+ proyek untuk klien: aplikasi full-stack, sistem IoT/embedded, dan tooling internal dari konsep hingga production.'
		}
	],
	skillsTitle: 'Keahlian',
	skills: [
		{
			title: 'Sistem & Embedded',
			items: ['Rust', 'Embedded Linux', 'IoT', 'GPIO / I²C', 'Firmware']
		},
		{
			title: 'Backend & Data',
			items: ['PostgreSQL', 'SQLite', 'API design', 'Async systems', 'Docker']
		},
		{ title: 'Frontend', items: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'WebRTC'] },
		{ title: 'Platform & Tools', items: ['Nix / NixOS', 'Linux', 'CI/CD', 'OpenTelemetry', 'Git'] }
	],
	contactTitle: 'Kontak',
	contactIntro:
		'Punya peluang kerja atau proyek? Kirim pesan lewat formulir ini — saya membaca setiap pesan yang masuk.',
	form: {
		name: 'Nama',
		email: 'Email Anda',
		kind: 'Keperluan',
		kindJob: 'Peluang kerja',
		kindProject: 'Proyek / freelance',
		kindOther: 'Lainnya',
		message: 'Pesan',
		send: 'Kirim pesan',
		sending: 'Mengirim…',
		success: 'Terima kasih — pesan terkirim. Saya akan membalas ke email Anda.',
		error: 'Pengiriman gagal. Coba lagi sebentar lagi.',
		invalid: 'Periksa kembali isian formulir (nama, email valid, pesan minimal 10 karakter).',
		privacy:
			'Privasi: nama, email, dan pesan Anda hanya digunakan untuk membalas pesan ini. Tidak dijual, tidak untuk newsletter, dan tidak dibagikan ke pihak lain.'
	},
	footer: 'Ade Muhamad Ramdani — Kuningan, Jawa Barat, Indonesia',
	alternateLabel: 'English',
	alternateHref: 'en/'
};
