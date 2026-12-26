/** Content model for the portfolio. Content lives in typed data modules
 * (id.ts / en.ts); components only render it. This keeps copy edits
 * reviewable without touching markup (clean-architecture-lite for a
 * static site: domain data -> components -> routes). */

export type Locale = 'id' | 'en';

export interface Project {
	name: string;
	tagline: string;
	description: string;
	stack: string[];
	/** Public link, or null for confidential work. */
	href: `https://${string}` | null;
	confidential: boolean;
}

export interface Experience {
	role: string;
	org: string;
	period: string;
	summary: string;
}

export interface SkillGroup {
	title: string;
	items: string[];
}

export interface PortfolioContent {
	locale: Locale;
	metaTitle: string;
	metaDescription: string;
	nav: { projects: string; experience: string; skills: string; contact: string; resume: string };
	hero: {
		role: string;
		headline: string;
		sub: string;
		availability: string;
		location: string;
		ctaProjects: string;
		ctaContact: string;
		stats: { value: string; label: string }[];
	};
	projectsTitle: string;
	projectsIntro: string;
	confidentialNote: string;
	viewProject: string;
	projects: Project[];
	experienceTitle: string;
	experience: Experience[];
	skillsTitle: string;
	skills: SkillGroup[];
	contactTitle: string;
	contactIntro: string;
	form: {
		name: string;
		email: string;
		kind: string;
		kindJob: string;
		kindProject: string;
		kindOther: string;
		message: string;
		send: string;
		sending: string;
		success: string;
		error: string;
		invalid: string;
		privacy: string;
	};
	footer: string;
	alternateLabel: string;
	alternateHref: string;
}
