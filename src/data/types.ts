export type Locale = 'en' | 'ko';

export type ProjectLinkKey = 'github' | 'youtube' | 'paper' | 'slides';

export interface ProjectLinks {
	github: string;
	youtube: string;
	paper: string;
	slides: string;
}

export interface ProjectSection {
	image: string;
	label: string;
	caption: string;
}

export interface Project {
	slug: string;
	title: string;
	subtitle: string;
	year: string;
	role: string;
	category: string;
	summary: string;
	image: string;
	imageAlt: string;
	sections: ProjectSection[];
	techStack: string[];
	tags: string[];
	links: ProjectLinks;
	featured: boolean;
}

export interface Metric {
	value: string;
	label: string;
	description: string;
}

export interface Domain {
	title: string;
	description: string;
	bullets: string[];
	image?: string;
	imageAlt?: string;
}

export interface Publication {
	title: string;
	venue: string;
	year: string;
	type: string;
	summary: string;
	links: {
		paper: string;
		slides: string;
	};
}

export interface Award {
	title: string;
	organization: string;
	issuer: string;
	year: string;
	presenter: string;
	recipients: string[];
	image?: string;
	imageAlt?: string;
}
