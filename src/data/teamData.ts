export interface SocialLinks {
	telegram?: string;
	email?: string;
	github?: string;
	instagram?: string;
	phone?: string;
}

export interface Skill {
	name: string;
	level: number;
}

export interface Experience {
	position: string;
	company: string;
	period: string;
	description: string;
}

export interface Education {
	degree: string;
	institution: string;
	period: string;
}

export interface RoadmapItem {
  year: number;
  title: string;
  description: string;
  achievements: string[];
}

export interface TeamMember {
  id: string;
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  name: string;
  position: string;
  role?: 'cto' | 'lead' | 'dev';
  isActive?: boolean;
  image: string;
  profilePath: string;
  description: string;
  socialLinks: SocialLinks;
  roadmap?: RoadmapItem[]; // ← добавьте это поле
}

export const teamMembers: TeamMember[] = [
	{
		id: "1",
		name: "Харлампьев Ренат",
		position: "Fullstack developer",
		description: "Основатель компании с 10-летним опытом в веб-разработке. Специализируюсь на создании высоконагруженных приложений с использованием современных технологий.",
		image: "/images/team/renat.jpg",
		profilePath: "ShiruiSan",
		socialLinks: {
			telegram: "https://t.me/ShiruiSan",
			email: "mailto:renat@example.com",
			github: "https://github.com/renat-dev",
		},
		skills: [
			{ name: "JavaScript/TypeScript", level: 95 },
			{ name: "React/Next.js", level: 90 },
			{ name: "Node.js/NestJS", level: 85 },
			{ name: "Database Design", level: 80 },
			{ name: "DevOps", level: 75 },
		],
		experience: [
			{
				position: "Lead Developer",
				company: "TechSolutions Inc.",
				period: "2020 - Present",
				description: "Руководство командой разработчиков, архитектура сложных систем",
			},
			{
				position: "Senior Fullstack Developer",
				company: "WebInnovations",
				period: "2016 - 2020",
				description: "Разработка и оптимизация веб-приложений",
			},
			{
				position: "Frontend Developer",
				company: "DigitalAgency",
				period: "2013 - 2016",
				description: "Создание пользовательских интерфейсов",
			},
		],
		education: [
			{
				degree: "Магистр компьютерных наук",
				institution: "Якутский государственный университет",
				period: "2011 - 2016",
			},
		],
	},
	{
		id: "2",
		name: "Перьмяков Никита",
		position: "UI/UX Designer",
		description: "Специалист по созданию интуитивно понятных интерфейсов. Фокусируюсь на создании удобных и эстетичных пользовательских интерфейсов.",
		image: "/images/team/nikita.jpg",
		profilePath: "nikita",
		socialLinks: {
			instagram: "https://instagram.com/nikita_designer",
			phone: "tel:+79991234567",
		},
		skills: [
			{ name: "UI/UX Design", level: 90 },
			{ name: "Figma", level: 95 },
			{ name: "Prototyping", level: 85 },
			{ name: "User Research", level: 80 },
		],
		experience: [
			{
				position: "Senior UI/UX Designer",
				company: "DesignStudio",
				period: "2018 - Present",
				description: "Проектирование пользовательских интерфейсов для веб и мобильных приложений",
			},
		],
		education: [
			{
				degree: "Бакалавр дизайна",
				institution: "Московский институт дизайна",
				period: "2014 - 2018",
			},
		],
	},
	{
		id: "3",
		name: "Иванов Михаил",
		position: "Backend Developer",
		description: "Эксперт по серверной части и архитектуре приложений. Специализируюсь на оптимизации серверных систем.",
		image: "/images/team/mikhail.jpg",
		profilePath: "mikhail",
		socialLinks: {
			github: "https://github.com/mikhail-code",
			email: "mailto:mikhail@example.com",
		},
		skills: [
			{ name: "Python", level: 90 },
			{ name: "Django", level: 85 },
			{ name: "PostgreSQL", level: 80 },
			{ name: "API Development", level: 85 },
		],
		experience: [
			{
				position: "Backend Developer",
				company: "TechCorp",
				period: "2019 - Present",
				description: "Разработка серверной части высоконагруженных систем",
			},
		],
		education: [
			{
				degree: "Бакалавр информационных технологий",
				institution: "Санкт-Петербургский университет",
				period: "2015 - 2019",
			},
		],
	},
	{
		id: "4",
		name: "Габышев Давид",
		position: "Project Manager",
		description: "Организует рабочие процессы и коммуникацию в команде. Обеспечиваю выполнение проектов в срок.",
		image: "/images/team/david.jpg",
		profilePath: "david",
		socialLinks: {
			phone: "tel:+79997654321",
			telegram: "https://t.me/david_manager",
		},
		skills: [
			{ name: "Project Management", level: 90 },
			{ name: "Agile/Scrum", level: 85 },
			{ name: "Team Leadership", level: 80 },
		],
		experience: [
			{
				position: "Project Manager",
				company: "InnovateTech",
				period: "2020 - Present",
				description: "Управление проектами и командами разработки",
			},
		],
		education: [
			{
				degree: "Магистр управления проектами",
				institution: "Московский государственный университет",
				period: "2016 - 2020",
			},
		],
	},
	{
		id: "698cc71b-75de-4123-ae34-9281c24ad1bf",
		name: "Стручков Радислав",
		position: "Project Manager",
		description: "Организует рабочие процессы и коммуникацию в команде. Стремлюсь к оптимизации рабочих процессов.",
		image: "/images/team/radislav.jpg",
		profilePath: "radislav",
		socialLinks: {
			phone: "tel:+79997654321",
			telegram: "https://t.me/radislav_manager",
		},
		skills: [
			{ name: "Project Management", level: 85 },
			{ name: "Agile/Scrum", level: 80 },
			{ name: "Team Coordination", level: 80 },
		],
		experience: [
			{
				position: "Project Manager",
				company: "TechTrend",
				period: "2021 - Present",
				description: "Координация проектов и управление командами",
			},
		],
		education: [
			{
				degree: "Бакалавр управления",
				institution: "Новосибирский государственный университет",
				period: "2017 - 2021",
			},
		],
	},
	{
		id: "6",
		name: "Аргунов Айсен",
		position: "Project Manager",
		description: "Организует рабочие процессы и коммуникацию в команде. Фокусируюсь на эффективной коммуникации.",
		image: "/images/team/aysen.jpg",
		profilePath: "aysen",
		socialLinks: {
			phone: "tel:+79997654321",
			telegram: "https://t.me/aysen_manager",
		},
		skills: [
			{ name: "Project Management", level: 88 },
			{ name: "Agile/Scrum", level: 82 },
			{ name: "Stakeholder Management", level: 85 },
		],
		experience: [
			{
				position: "Project Manager",
				company: "FutureTech",
				period: "2020 - Present",
				description: "Управление проектами и взаимодействие с заинтересованными сторонами",
			},
		],
		education: [
			{
				degree: "Магистр управления проектами",
				institution: "Якутский государственный университет",
				period: "2016 - 2020",
			},
		],
	},
];