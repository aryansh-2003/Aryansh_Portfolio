// ─── Types ────────────────────────────────────────────────────────────────────

export interface ResumeLink {
	label: string;
	url: string;
	type: 'primary' | 'secondary';
}

export interface ResumeAbout {
	name: string;
	role: string;
	bio: string;
	facts: string[];
	links: ResumeLink[];
}

export interface ResumeProject {
	name: string;
	desc: string;
	tech: string[];
	url?: string;
}

export interface ResumeSkills {
	frontend: string[];
	backend: string[];
	tools: string[];
}

export interface ResumeContact {
	email: string;
	github: string;
	linkedin: string;
	twitter: string;
	location: string;
	available: boolean;
}

export interface ResumeData {
	about: ResumeAbout;
	projects: ResumeProject[];
	skills: ResumeSkills;
	contact: ResumeContact;
}


export const resume: ResumeData = {
	about: {
		name: 'Aryansh Dixit',
		role: 'Full-Stack & Creative Developer',
		bio: 'I build fast, accessible, and visually rich web applications. Passionate about bridging design and engineering — from pixel-perfect interfaces to robust backend systems.',
		facts: [ '10+ shipped products', 'Freelancer Developer', 'Coffee-driven'],
		links: [
			{ label: 'GitHub', url: 'https://github.com/aryansh-2003', type: 'primary' },
			{ label: 'Portfolio', url: '/', type: 'secondary' },
			{ label: 'Resume PDF', url: '#', type: 'secondary' }
		]
	},

	projects: [
		{
			name: 'YOLO',
			desc: 'An engaging, real-time chat platform built on the MERN stack, leveraging WebSockets for instant messaging and shadcn for a highly interactive, themed user interface.',
			tech: ['React', 'Node.js', 'WebSocket', 'Express.js','MongoDB']
		},
		{
			name: 'ChalChitram',
			desc: 'A comprehensive, YouTube-inspired video streaming platform built on the MERN stack, featuring secure JWT authentication, personalized watch history, and robust CRUD-based content management.',
			tech: ['React', 'Node.js', 'JWT Tokens', 'Express.js','MongoDB','Cloudinary SDK']
		},
		{
			name: 'Core-Memory Generator',
			desc: 'An interactive digital greeting platform that empowers users to craft personalized, highly-themed surprise wishes—featuring immersive live previews—and instantly share them via custom-generated links.',
			tech: ['React.js', 'Tailwind Css', 'Node.js']
		},
		{
			name: 'Imacia',
			desc: 'A visually stunning wallpaper discovery platform built with React and Tailwind CSS, leveraging the Pexels API and shadcn components to deliver high-quality, free downloads in a sleek interface.',
			tech: ['React', 'Radix UI', 'Context Api','Vanilla Extract','Shadcn Library']
		}
	],

	skills: {
		frontend: ['React.js', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
		backend: ['Node.js', 'Express.js','MongoDB', 'Redis','MySql'],
		tools: ['Git / GitHub', 'Vercel', 'CI/CD']
	},

	contact: {
		email: 'aryanshdixit24@gmail.dev',
		github: 'github.com/aryansh-2003/',
		linkedin: 'linkedin.com/in/aryansh-dixit-1046b2305',
		twitter: '@TechnicalBanda_',
		location: 'Aligarh, UP',
		available: true
	}
};
