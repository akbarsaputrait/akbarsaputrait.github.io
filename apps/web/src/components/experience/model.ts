export interface Experience {
	company: string;
	legalName?: string;
	location?: string;
	role: string;
	startDate?: string;
	endDate?: string;
	description: string;
	highlights?: string[];
	technologies: Technology[];
	url?: string;
}

export type Technology =
	| "Angular"
	| "React"
	| "NestJS"
	| "TypeScript"
	| "NgRx"
	| "Nuxt"
	| "Docker"
	| "NextJS"
	| "MySQL"
	| "Prisma"
	| "TailwindCSS"
	| "Material Design"
	| "Bootstrap"
	| "n8n"
	| "Bun"
	| "Firebase"
	| "Redis"
	| "Tauri"
	| "Rust";

export const technologies: Record<Technology, string> = {
	Angular: "https://cdn.simpleicons.org/angular",
	React: "https://cdn.simpleicons.org/react",
	NestJS: "https://cdn.simpleicons.org/nestjs",
	TypeScript: "https://cdn.simpleicons.org/typescript",
	NgRx: "https://cdn.simpleicons.org/ngrx",
	Nuxt: "https://cdn.simpleicons.org/nuxt",
	Docker: "https://cdn.simpleicons.org/docker",
	NextJS: "https://cdn.simpleicons.org/nextdotjs",
	MySQL: "https://cdn.simpleicons.org/mysql",
	Prisma: "https://cdn.simpleicons.org/prisma",
	TailwindCSS: "https://cdn.simpleicons.org/tailwindcss",
	"Material Design": "https://cdn.simpleicons.org/materialdesign",
	Bootstrap: "https://cdn.simpleicons.org/bootstrap",
	n8n: "https://cdn.simpleicons.org/n8n",
	Bun: "https://cdn.simpleicons.org/bun",
	Firebase: "https://cdn.simpleicons.org/firebase",
	Redis: "https://cdn.simpleicons.org/redis",
	Tauri: "https://cdn.simpleicons.org/tauri",
	Rust: "https://cdn.simpleicons.org/rust",
};

export const workExperience: Experience[] = [
	{
		company: "RozoAI",
		highlights: [
			"Published @rozoai/intent-pay, an embeddable USDC payment library for Stellar, EVM, and Solana.",
			"Built cross-chain bridge and merchant payment features during a Stellar Community Fund-supported initiative.",
			"Contributed backend features using Supabase Edge Functions.",
		],
		location: "United States · Remote",
		role: "Full-stack Engineer — Freelance Contributor",
		startDate: "August 2025",
		endDate: "October 2026",
		description:
			"Contributed to RozoAI's payment suite in a Stellar Community Fund-supported initiative. Built and published @rozoai/intent-pay, a cross-chain payment bridge, and merchant payment features across Stellar, EVM, and Solana; also contributed backend features with Supabase Edge Functions.",
		technologies: ["React", "TypeScript", "NextJS"],
		url: "https://rozo.ai/",
	},
	{
		company: "SimpliDOTS",
		highlights: [
			"Unblocked the Angular 13 → 18 upgrade and established Node.js 20 compatibility.",
			"Built Firebase Cloud Messaging notifications and established frontend development guidelines.",
			"Contributed features and performance fixes to backend microservice APIs.",
		],
		legalName: "PT Simpli Inovatif Mandiri",
		location: "Medan, Indonesia · Remote",
		role: "Fullstack Web Developer (Frontend Focused)",
		startDate: "June 2024",
		endDate: "November 2026",
		description:
			"Unblocked the Angular 13 → 18 upgrade; built Sales Management Hub notifications with Firebase Cloud Messaging, RxJS streams, reusable UI, and state management; established frontend guidelines; contributed features and performance fixes to backend microservice APIs.",
		technologies: ["Angular", "TypeScript", "NgRx", "Firebase"],
		url: "https://simplidots.com/",
	},
	{
		company: "Mindwork Interactive",
		highlights: [
			"Built a type-safe monorepo with Next.js, tRPC, Drizzle ORM, and ElysiaJS.",
			"Delivered fullstack features with Bun and PostgreSQL in a distributed international team.",
		],
		location: "Kuala Lumpur, Malaysia · Remote",
		role: "Fullstack Web Developer",
		startDate: "July 2024",
		endDate: "February 2025",
		description:
			"Implemented a type-safe monorepo using tRPC, Drizzle ORM, ElysiaJS, Next.js, and PostgreSQL for an international remote team.",
		technologies: ["NextJS", "TypeScript", "Bun"],
	},
	{
		company: "SURGE",
		highlights: [
			"Led Kelola's cross-functional team, supporting 200+ clients and 20,000+ daily orders, with peaks of 100,000.",
			"Built stock synchronization across nine marketplaces and Kelola Bayar's embeddable checkout.",
			"Shipped NestJS backend features and automated builds and deployments with Drone.io, Docker, and Portainer.",
		],
		legalName: "PT Solusi Sinergi Digital Tbk.",
		location: "Malang, Indonesia · On-site",
		role: "Fullstack Web Developer & Team Lead",
		startDate: "August 2022",
		endDate: "June 2024",
		description:
			"Led Kelola's cross-functional team and supported growth to 200+ clients, processing 20,000+ daily orders and up to 100,000 on peak days. Built automatic stock sync across nine marketplaces and an embeddable payment checkout; shipped NestJS backend features and CI/CD with Drone.io, Docker, and Portainer.",
		technologies: ["React", "NestJS", "TypeScript", "Docker", "Redis"],
		url: "https://surge.co.id/",
	},
	{
		company: "Keeppack",
		highlights: [
			"Co-built staff and client portals serving 50–100 clients and 2,000–4,000 outbound orders per day.",
			"Integrated Tokopedia, Shopee, and TikTok Shop to automate order ingestion and fulfillment requests.",
			"Co-led migration from Nuxt.js to Angular 9, Tailwind CSS, and Angular Material.",
		],
		legalName: "PT Gudang Anak Bangsa",
		location: "Jakarta, Indonesia · Remote",
		role: "Frontend Web Developer",
		startDate: "June 2019",
		endDate: "August 2022",
		description:
			"Co-built order-fulfillment SaaS with staff and client portals for 50–100 clients and 2,000–4,000 daily outbound orders. Integrated Tokopedia, Shopee, and TikTok Shop; co-led migration from Nuxt.js and Element UI to Angular 9, Tailwind CSS, and Angular Material.",
		technologies: ["Nuxt", "Angular", "TypeScript"],
		url: "https://keeppack.id/",
	},
];

export const projects: Experience[] = [
	{
		company: "ARK DeFAI",
		role: "Frontend Web Developer",
		startDate: "June 2025",
		endDate: "August 2025",
		description:
			"Built responsive landing page from scratch with Next.js, Shadcn/UI, Tailwind CSS, and animations; also sliced dashboard UI from Figma.",
		technologies: ["NextJS", "TypeScript", "TailwindCSS"],
		url: "https://arkdefai.com/",
	},
	// {
	// 	company: "Jemparing App",
	// 	role: "Fullstack Web Developer",
	// 	startDate: "September 2023",
	// 	endDate: "October 2023",
	// 	description:
	// 		"Built a student management system for tracking violations and rewards using Next.js and Prisma.",
	// 	technologies: ["NextJS", "Prisma", "MySQL"],
	// 	url: "https://jemparing.vercel.app/",
	// },
	// {
	// 	company: "RealPlus",
	// 	role: "Frontend Web Developer",
	// 	startDate: "November 2023",
	// 	endDate: "December 2023",
	// 	description:
	// 		"Created a modern real estate landing page focused on property showcase and lead generation.",
	// 	technologies: ["NextJS", "TailwindCSS"],
	// 	url: "https://realplus.vercel.app/",
	// },
	{
		company: "Rosty",
		role: "Frontend Web Developer",
		startDate: "April 2021",
		endDate: "November 2021",
		description:
			"Developed web app and admin portal for a workforce-management platform using Angular 11, Angular Material, and Tailwind CSS.",
		technologies: ["Angular", "Material Design", "TailwindCSS"],
	},
	{
		company: "BonBon",
		role: "Frontend Web Developer",
		startDate: "August 2020",
		endDate: "December 2021",
		description:
			"Built a back-office portal for a feature-rich POS system using Angular 10 and Angular Bootstrap.",
		technologies: ["Angular", "Bootstrap"],
	},
];

export const personalLibrary: Experience[] = [
	{
		company: "Sela",
		role: "Author & Maintainer",
		description:
			"A calm, local-first reminder for thoughts that arrive at the wrong time. Designed with ADHD in mind.",
		url: "https://sela.akbarsaputrait.tech/",
		technologies: ["React", "Tauri", "Rust"],
	},
	{
		company: "Ngememoize",
		role: "Author & Maintainer",
		description:
			"Designed and published an open-source Angular library for function memoization to address recurring application performance gaps.",
		technologies: ["TypeScript", "Angular"],
		url: "https://ngememoize.vercel.app/",
	},
];
