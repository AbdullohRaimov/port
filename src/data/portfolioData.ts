export interface Project {
  id: string;
  title: { uz: string; en: string };
  category: 'fullstack' | 'frontend' | 'backend';
  categoryLabel: { uz: string; en: string };
  description: { uz: string; en: string };
  longDescription: { uz: string; en: string };
  image: string;
  tags: string[];
  features: { uz: string[]; en: string[] };
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface SkillCategory {
  title: { uz: string; en: string };
  iconName: string;
  skills: { name: string; level: number; icon: string }[];
}

export interface ExperienceItem {
  id: string;
  role: { uz: string; en: string };
  company: string;
  period: string;
  type: { uz: string; en: string };
  description: { uz: string; en: string };
  achievements: { uz: string[]; en: string[] };
  technologies: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    title: { uz: string; en: string };
    tagline: { uz: string; en: string };
    bio: { uz: string; en: string };
    location: string;
    email: string;
    phone: string;
    telegram: string;
    github: string;
    linkedin: string;
    availableForHire: boolean;
  };
  stats: {
    value: string;
    label: { uz: string; en: string };
  }[];
  skillCategories: SkillCategory[];
  projects: Project[];
  experiences: ExperienceItem[];
}

import project1 from '../assets/project1.jpg';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';

export const portfolioData: PortfolioData = {
  personal: {
    name: "Abdulloh Raimov",
    title: {
      uz: "Full-Stack Dasturchi & Tizim Me'mori",
      en: "Full-Stack Developer & Software Architect"
    },
    tagline: {
      uz: "Zamonaviy, tez va xavfsiz web hamda raqamli yechimlarni yarataman.",
      en: "Crafting modern, high-performance web applications & digital experiences."
    },
    bio: {
      uz: "3 yildan ortiq tajribaga ega Full-Stack dasturchiman. React, TypeScript, Node.js va Python yordamida murakkab va foydalanuvchi uchun qulay web ilovalar barpo etaman. Clean Architecture va mikroservis yondashuvlariga rioya qilaman.",
      en: "Full-stack developer with 3+ years of experience building scalable, responsive, and intuitive web applications using React, TypeScript, Node.js, and Python. Dedicated to clean architecture and smooth UX."
    },
    location: "Toshkent, O'zbekiston",
    email: "shuxrat.raimov.1607@gmail.com",
    phone: "+998 94 318 1600",
    telegram: "https://t.me/RaimovAbdulloh",
    github: "https://github.com/RaimovAbdulloh",
    linkedin: "https://linkedin.com/in/abdulloh-raimov",
    availableForHire: true
  },
  stats: [
    { value: "3+", label: { uz: "Yillik Tajriba", en: "Years Experience" } },
    { value: "25+", label: { uz: "Muvaffaqiyatli Loyiha", en: "Projects Completed" } },
    { value: "15+", label: { uz: "Mamnun Mijozlar", en: "Happy Clients" } },
    { value: "99.9%", label: { uz: "Kod Sifati & Uptime", en: "Code Quality & Uptime" } }
  ],
  skillCategories: [
    {
      title: { uz: "Frontend Ishlanmalar", en: "Frontend Development" },
      iconName: "Layout",
      skills: [
        { name: "React.js / Next.js", level: 95, icon: "Code2" },
        { name: "TypeScript", level: 90, icon: "FileCode" },
        { name: "Tailwind CSS / SCSS", level: 95, icon: "Palette" },
        { name: "Redux Toolkit / Zustand", level: 88, icon: "Cpu" },
        { name: "Framer Motion", level: 85, icon: "Sparkles" }
      ]
    },
    {
      title: { uz: "Backend & Server", en: "Backend & Cloud" },
      iconName: "Server",
      skills: [
        { name: "Node.js / Express / NestJS", level: 92, icon: "Server" },
        { name: "Python / FastAPI / Django", level: 85, icon: "Terminal" },
        { name: "REST API & GraphQL", level: 90, icon: "Network" },
        { name: "PostgreSQL / MongoDB", level: 88, icon: "Database" },
        { name: "Redis & WebSockets", level: 82, icon: "Zap" }
      ]
    },
    {
      title: { uz: "DevOps & Vositalar", en: "DevOps & Tools" },
      iconName: "Wrench",
      skills: [
        { name: "Docker & Containerization", level: 85, icon: "Box" },
        { name: "Git / GitHub / CI/CD", level: 92, icon: "GitBranch" },
        { name: "Linux / Nginx", level: 80, icon: "HardDrive" },
        { name: "Jest / Vitest", level: 82, icon: "CheckCircle2" }
      ]
    }
  ],
  projects: [
    {
      id: "project-1",
      title: { uz: "EcoMarket — Smart E-Commerce Platforma", en: "EcoMarket — Smart E-Commerce Platform" },
      category: "fullstack",
      categoryLabel: { uz: "Full-Stack Loyiha", en: "Full-Stack App" },
      description: {
        uz: "Katta hajmli online do'kon va to'lov tizimiga integratsiyalashgan platforma.",
        en: "Scalable e-commerce platform with real-time analytics and payment integration."
      },
      longDescription: {
        uz: "Ushbu loyiha zamonaviy onlayn xarid tajribasini taqdim etadi. Stripe va Payme integratsiyasi, tezkor qidiruv engine, savatcha va buyurtmalarni jonli kuzatish funksiyalariga ega.",
        en: "A feature-rich e-commerce solution offering seamless checkout with Stripe and Payme, real-time inventory synchronization, and custom admin dash graphs."
      },
      image: project1,
      tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "Redux"],
      features: {
        uz: ["Real-time buyurtmalar monitoringi", "Payme & Click Integratsiya", "Super-fast server-side rendering", "Admin panel va tahlillar"],
        en: ["Real-time order tracking", "Multi-payment gateway integration", "High speed pagination & search", "Comprehensive Admin analytics"]
      },
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true
    },
    {
      id: "project-2",
      title: { uz: "TaskPulse — Cloud SaaS Boshqaruv Tizimi", en: "TaskPulse — Cloud SaaS Platform" },
      category: "frontend",
      categoryLabel: { uz: "Frontend & UI/UX", en: "Frontend & UI/UX" },
      description: {
        uz: "Jamoalar uchun loyiha va topshiriqlarni boshqaruvchi interaktiv SaaS ilova.",
        en: "Interactive team project management tool with Kanban boards and workflow automation."
      },
      longDescription: {
        uz: "Drag-and-drop Kanban doskalari, jamoaviy chat va topshiriqlar analitikasi bilan ta'minlangan zamonaviy bulutli SaaS boshqaruv paneli.",
        en: "Modern SaaS suite featuring drag-and-drop Kanban boards, team live collaboration, automated notification triggers, and dark glassmorphic design."
      },
      image: project2,
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand"],
      features: {
        uz: ["Drag & Drop Kanban doskasi", "Jonli xabarnomalar", "Dizayn tizimi va Glassmorphism UI", "Analitik grafik va hisobotlar"],
        en: ["Drag & Drop Kanban boards", "Live notifications", "Custom Glassmorphism UI", "Detailed team performance metrics"]
      },
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true
    },
    {
      id: "project-3",
      title: { uz: "NeuralMind — Sun'iy Intellekt Assistent", en: "NeuralMind — AI Workspace Assistant" },
      category: "backend",
      categoryLabel: { uz: "Full-Stack & AI", en: "Full-Stack & AI" },
      description: {
        uz: "OpenAI GPT API ga ulangan intellektual chat va hujjatlar tahlilchisi.",
        en: "AI-powered knowledge search, automated doc summarizer & smart chat interface."
      },
      longDescription: {
        uz: "Hujjatlarni avtomatik o'qib tahlil qiluvchi va savollarga soniyalar ichida javob qaytaruvchi LLM ilova.",
        en: "Advanced AI application utilizing OpenAI API and Vector Database for smart document retrieval, PDF summarization, and context-aware responses."
      },
      image: project3,
      tags: ["React", "FastAPI", "Python", "OpenAI API", "Pinecone", "Tailwind"],
      features: {
        uz: ["PDF hujjatlarni tahlil qilish", "Kontekstli sun'iy intellekt suhbati", "FastAPI yuqori tezlikdagi backend", "KOD va matnlarni avto-generate qilish"],
        en: ["PDF document analysis & parsing", "Contextual AI conversation", "High performance FastAPI backend", "Code generation assistant"]
      },
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true
    }
  ],
  experiences: [
    {
      id: "exp-1",
      role: { uz: "Senior Full-Stack Dasturchi", en: "Senior Full-Stack Developer" },
      company: "TechInnovation Studio",
      period: "2023 - Hozirgacha",
      type: { uz: "To'liq stavka", en: "Full-time" },
      description: {
        uz: "Katta hajmli web ilovalar va mikroservis me'morchiligini loyihalash hamda ishlab chiqish.",
        en: "Leading the core full-stack team in designing high-throughput web apps and microservices."
      },
      achievements: {
        uz: [
          "React va Node.js loyihalari unumdorligini 45% ga oshirish erishildi",
          "Tizim xavfsizligi va JWT/OAuth2 autentifikatsiyasini yangilash",
          "Junior dasturchilarga mentorlik qilish va Code Review o'tkazish"
        ],
        en: [
          "Optimized application load times by 45% using React optimization & caching",
          "Implemented robust OAuth2 / JWT authorization with Redis session management",
          "Mentored junior developers and enforced architectural code standards"
        ]
      },
      technologies: ["React", "TypeScript", "Node.js", "Docker", "PostgreSQL", "Tailwind CSS"]
    },
    {
      id: "exp-2",
      role: { uz: "Frontend Web Dasturchi", en: "Frontend Developer" },
      company: "NextGen Software",
      period: "2022 - 2023",
      type: { uz: "Masofaviy", en: "Remote" },
      description: {
        uz: "Interaktiv foydalanuvchi interfeyslari va SPA ilovalar yaratish.",
        en: "Developed interactive, user-focused web interfaces and single-page applications."
      },
      achievements: {
        uz: [
          "10+ loyiha uchun responsive va foydalanishga qulay UI tayyorlandi",
          "Tailwind CSS va Framer Motion yordamida animatsiyalar boyitildi"
        ],
        en: [
          "Delivered 10+ pixel-perfect responsive web interfaces",
          "Designed dynamic micro-interactions using Framer Motion"
        ]
      },
      technologies: ["React", "JavaScript", "Tailwind CSS", "REST API", "Git"]
    }
  ]
};
