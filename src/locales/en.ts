// =============================================================================
//  ENGLISH CONTENT  —  edit freely, this is your source of truth.
//  Mirror of fr.ts. Keep the same keys. See fr.ts for the "to review" notes.
// =============================================================================

import type { Content } from './fr'

// Public files live under the site base (a sub-folder on GitHub Pages)
const BASE = import.meta.env.BASE_URL
const CV_URL = `${BASE}CV_Nala_Rehareha.pdf`

export const en: Content = {
  meta: {
    title: 'Nala Rehareha • Portfolio',
    description:
      'Portfolio of Nala Rehareha, Agentic AI Engineer & Full-Stack Developer. Projects, experience and skills.',
    locale: 'en_US',
  },

  nav: {
    projects: 'Projects',
    experience: 'Experience',
    about: 'About me',
    soft: 'Skills',
    contact: 'Contact',
  },

  header: {
    brand: 'Nala Rehareha',
    tagline: 'Agentic AI Engineer & Full-Stack Developer',
    downloadCv: 'Download CV',
    cvUrl: CV_URL,
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  hero: {
    eyebrow: 'Salama, I am',
    name: 'Nala Rehareha',
    title: 'About me',
    imageAlt: 'Portrait of Nala Rehareha smiling',
    portraitNote: 'This is a real human, not an AI agent xD',
    lead: 'Agentic AI Engineer & Full-Stack Developer.',
    greeting: 'Hi, I’m Rehareha.',
    // A fragment wrapped in **double stars** is set in bold
    paragraphs: [
      'I’m an **Agentic AI Engineer and Full-Stack Developer** with three years of professional experience. I build systems that hold up in production, not just in demos.',
      'Most recently, I built AI agents that turn messy product data into marketplace-ready catalogues, **four times faster** than doing it by hand.',
      'I’m also completing a master’s degree in **MIAGE MBDS (Mobiquity, Big Data and Systems Integration) at Université Côte d’Azur**.',
      'This site is a growing album of my work: the projects I finished (and remembered to photograph), plus the ones still in progress.',
      'When I’m not coding, I’m in the garden. It’s like debugging, except the plants never give you an error message. Otherwise I’m swimming, cooking, reading or plotting the next trip.',
      'Got messy data or a workflow that eats your team’s time? Let me turn it into AI agents that hold up in production.',
    ],
    resumeCta: 'View my CV',
    resumeHref: CV_URL,
    cta: 'Contact me',
    ctaHref: '#contact',
  },

  cover: {
    cta: 'See my work',
    ctaHref: '#projects',
  },

  projects: {
    title: 'Projects',
    role: 'Role',
    challenge: 'Challenge',
    solution: 'Solution',
    results: 'Results',
    viewProject: 'View project',
    privateProject: 'Private project',
    items: [
      {
        org: 'Smartelia',
        icon: `${BASE}logos/smartelia.png`,
        typeBadge: 'Pro',
        statusBadge: 'In progress',
        done: false,
        title: 'Multi-agent AI catalogue platform',
        role: 'Agentic AI Engineer & Full-Stack Developer',
        challenge:
          'Manually building product catalogue matrices for Amazon and other marketplaces was slow and repetitive.',
        solution:
          'A multi-agent AI platform built with Claude that automates marketplace catalogue production, from data structuring and image matching to SEO content and matrix generation.',
        results: 'Targeting 75% faster matrix production (4×) for catalogue teams.',
        link: '',
      },
      {
        org: 'Peace in Garden',
        icon: 'spring',
        typeBadge: 'Pro',
        statusBadge: 'In progress',
        done: false,
        title: 'Landscaping website',
        role: 'Software Engineer',
        challenge:
          'A landscaping company operating across Madagascar needed a professional website to attract potential clients and generate requests for free on-site visits.',
        solution:
          "A responsive, conversion-focused website showcasing the company's landscaping services, completed projects, team expertise and contact information, with a user experience structured around clear service presentations, visual portfolios and strategically placed calls to action.",
        results:
          "A professional digital showcase designed to strengthen the company's online presence, highlight its expertise and simplify the process of requesting a free site visit.",
        link: '',
      },
      {
        org: 'Virtuocode',
        icon: `${BASE}logos/virtuocode.png`,
        typeBadge: 'Pro',
        statusBadge: 'Completed',
        done: true,
        title: 'Monday → GitHub development agent',
        role: 'Data & AI Engineering Intern',
        challenge:
          'Turning Monday.com tasks into code required many manual steps.',
        solution:
          'A fully autonomous AI coding agent leveraging Claude and OpenAI LLMs within a LangGraph pipeline: code analysis, implementation, automated QA, browser testing and human validation.',
        results:
          'Monday.com tasks converted directly into production-ready GitHub pull requests.',
        link: '',
      },
      // --- Hidden project: uncomment this block to show it again ---
      /*
      {
        org: 'Personal project',
        icon: 'angularjs',
        typeBadge: 'Personal',
        statusBadge: 'Completed',
        done: true,
        title: 'Shopping mall platform',
        role: 'Full-stack developer',
        challenge:
          'Manage stores, users and operations of a shopping mall with several profiles.',
        solution:
          'A multi-role platform with Node.js/Express, Angular and MongoDB; API design, authentication and role-based authorization.',
        results:
          'Centralized management of stores and users with role-differentiated access.',
        link: '',
      },
      */
    ],
  },

  tech: {
    title: 'Technical stack & expertise',
    subtitle: 'The technologies I work with, by domain.',
    learnMore: 'Learn more',
    showLess: 'Show less',
    techLabel: 'Technologies used',
    proofLabel: 'Projects & experience',
    close: 'Close',
    domains: [
      {
        title: 'AI & LLM',
        subtitle: 'Agents and orchestration',
        description:
          'I build AI agents and LLM orchestration workflows, with a human verification layer to guarantee the quality of the results.',
        icons: [
          { name: 'LangChain', icon: 'si:langchain' },
          { name: 'LangGraph', icon: 'si:langgraph' },
          { name: 'Gemini', icon: 'si:googlegemini' },
          { name: 'Claude', icon: 'si:anthropic' },
          { name: 'GPT', icon: 'si:openai' },
        ],
        proofs: [
          'Multi-agent AI platform with Claude for marketplace catalogue production (Smartelia)',
          'Multilingual SEO pipeline adapting Amazon content across seven European marketplaces (Smartelia)',
          'Amazon A+ content review tool with Gemini and LangChain (Smartelia)',
          'Monday → GitHub agent leveraging Claude and OpenAI via LangGraph (Virtuocode)',
        ],
      },
      {
        title: 'Backend',
        subtitle: 'Server-side development',
        description:
          'I build robust backend services and APIs, with particular attention to reliability, security and code maintainability.',
        icons: [
          { name: 'Java', icon: 'java' },
          { name: 'Python', icon: 'python' },
          { name: 'Node.js', icon: 'nodejs' },
          { name: 'Spring Boot', icon: 'spring' },
          { name: 'Django', icon: 'django' },
        ],
        proofs: [
          'Procurement & HR ERP in Java/Spring Boot synced with ERPNext',
          'Multi-role REST API in Node.js/Express with role-based authorization',
        ],
      },
      {
        title: 'Frontend',
        subtitle: 'User interfaces and experiences',
        description:
          'I design clear, responsive interfaces, from prototype to production, with care for user experience, accessibility and performance.',
        icons: [
          { name: 'React', icon: 'react' },
          { name: 'Next.js', icon: 'nextjs' },
          { name: 'Angular', icon: 'angularjs' },
          { name: 'TypeScript', icon: 'typescript' },
          { name: 'JavaScript', icon: 'javascript' },
        ],
        proofs: [
          'Interfaces for the multi-agent AI catalogue platform (React, Next.js) at Smartelia',
          'Responsive, conversion-focused showcase website for Peace in Garden',
          'Multi-role Angular platform with interfaces tailored to each profile',
        ],
      },
      {
        title: 'Data & databases',
        subtitle: 'Storage and cloud platforms',
        description:
          'I set up storage, pipelines and data analysis, from classic relational databases to cloud analytics platforms.',
        icons: [
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'Supabase', icon: 'supabase' },
          { name: 'Google Cloud SQL', icon: 'googlecloud' },
          { name: 'Google BigQuery', icon: 'si:googlebigquery' },
          { name: 'MongoDB', icon: 'mongodb' },
        ],
        proofs: [
          'Targeted web scraping and data extraction to fuel data-driven decisions (Smartelia)',
          'Analytics warehouse and queries on Google BigQuery',
          'MongoDB databases for the multi-role platform',
        ],
      },
      {
        title: 'Cloud & DevOps',
        subtitle: 'Infrastructure and deployment',
        description:
          'I deploy and operate containerized applications in the cloud, with reproducible Git workflows and performance monitoring.',
        icons: [
          { name: 'Docker', icon: 'docker' },
          { name: 'Google Cloud Platform', icon: 'googlecloud' },
          { name: 'Google Cloud Storage', icon: 'si:googlecloudstorage' },
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
        ],
        proofs: [
          'File storage and processing via Google Cloud Storage',
          'Git/GitHub workflows: branches, pull requests and code reviews',
        ],
      },
      {
        title: 'Tools',
        subtitle: 'Collaboration',
        description:
          'I use modern collaboration tools to streamline tracking, reporting and communication within teams.',
        icons: [
          { name: 'Google Sheets', icon: 'si:googlesheets' },
          { name: 'Monday.com', icon: 'si:monday' },
          { name: 'Slack', icon: 'slack' },
        ],
        proofs: [
          'Automated budget tracking and financial reporting with Google Sheets',
          'Conversion of Monday.com tasks into production-ready pull requests',
          'Team collaboration and notifications via Slack',
        ],
      },
    ],
  },

  experience: {
    title: 'Experience',
    subtitle: 'My professional path and key achievements.',
    achievementsLabel: 'Key achievements:',
    items: [
      {
        period: 'December 2025 – Present',
        start: '2025-12',
        role: 'Agentic AI Engineer & Full-Stack Developer',
        company: 'Smartelia',
        companyUrl: 'https://smartelia.com',
        logo: `${BASE}logos/smartelia.png`,
        location: '',
        achievements: [
          'Built a **multi-agent AI platform** with Claude to automate marketplace catalogue production, from data structuring and image matching to SEO content and matrix generation. Targeting 75% faster matrix production (4×) for catalogue teams.',
          'Engineered a **multilingual SEO pipeline** that auto-translates and adapts Amazon product content across seven European marketplaces, enforcing compliance standards and cutting production time significantly.',
          'Developed an **AI-driven Amazon A+ content review tool** with Gemini and LangChain, automating multi-client proofreading workflows and drastically reducing manual review time.',
          'Executed **targeted web scraping and data extraction** initiatives to fuel data-driven decisions across cross-functional teams.',
        ],
        tags: ['Python', 'React', 'Angular', 'Next.js', 'Node.js', 'Google Sheets'],
      },
      {
        period: 'August 2025 – December 2025',
        start: '2025-08',
        end: '2025-12',
        role: 'Data & AI Engineering Intern',
        company: 'Virtuocode',
        companyUrl: 'https://virtuocode.ai',
        logo: `${BASE}logos/virtuocode.png`,
        location: '',
        achievements: [
          'Built a **fully autonomous AI coding agent** that converts Monday.com tasks directly into production-ready GitHub pull requests, leveraging Claude and OpenAI LLMs within a LangGraph pipeline across a rigorous multi-step workflow: code analysis, implementation, automated QA, browser testing and human validation.',
        ],
        tags: ['Python', 'Monday.com', 'Slack', 'LangChain', 'LangGraph'],
      },
      {
        period: 'January 2024 – August 2025',
        start: '2024-01',
        end: '2025-08',
        role: 'Project Coordinator',
        company: 'Peace in Garden',
        location: '',
        achievements: [
          'Defined and implemented **communication strategy guidelines**, driving cohesive team alignment and leading end-to-end event planning and execution.',
          'Automated **budget tracking and financial reporting** using Google Sheets and integrated tools, streamlining workflows and reducing manual overhead.',
        ],
        tags: ['Google Sheets', 'Automation', 'Project management'],
      },
    ],
  },

  education: {
    title: 'Education & certifications',
    subtitle: 'Academic background and certifications.',
    educationLabel: 'Education',
    certificationsLabel: 'Certifications',
    verifyLabel: 'Verify',
    items: [
      {
        period: '2025 – Present',
        degree: "Master's in Computer Science, MIAGE – MBDS",
        school: 'Université Côte d’Azur',
        schoolUrl: 'https://univ-cotedazur.fr',
        logo: `${BASE}logos/uca.png`,
        highlight: '',
        details: [
          'MBDS track (Mobiquity, Big Data and Systems Integration): Big Data, data engineering and data analysis.',
          'Cloud, DevOps, IT administration, backend and frontend development, IoT and cybersecurity.',
          'Advanced web services (semantic web, ontologies, orchestration), mobile development and agile project management.',
        ],
      },
      {
        period: 'September 2022 – December 2025',
        degree: 'Bachelor of Science in Computer Science',
        school: 'IT University Madagascar',
        schoolUrl: 'https://www.ituniversity.mg',
        logo: `${BASE}logos/it-university.png`,
        highlight: '',
        details: [
          'Foundations of software engineering, algorithms and systems design.',
          'A complete curriculum covering full-stack development (web and databases).',
        ],
      },
    ],
    certifications: [
      {
        period: 'October 2026',
        name: 'EF SET English Certificate (C2 Proficient)',
        issuer: 'EF SET',
        details: [
          'C2 Proficient — the highest level on the CEFR scale.',
          'Full operational command of written and spoken English.',
        ],
        url: 'https://cert.efset.org/en/38SPU4',
      },
    ],
  },

  soft: {
    title: 'Skills & interests',
    blank: 'This page intentionally left blank for now',
    subtitle: 'What I bring beyond the code.',
    skillsLabel: 'Soft skills',
    interestsTitle: 'Interests',
    interestsLabel: 'When I’m not coding, you’ll often find me:',
    skills: [
      {
        title: 'Collaboration',
        text: 'I work smoothly with product, design and business teams.',
      },
      {
        title: 'Communication',
        text: 'I translate complex technical concepts into clear, accessible messages.',
      },
      {
        title: 'Problem solving',
        text: 'I break down challenges, weigh trade-offs and deliver pragmatic solutions.',
      },
    ],
    interests: [
      { title: 'Gardening', text: 'Debugging without error messages.' },
      { title: 'Swimming', text: 'To keep my mind clear.' },
      { title: 'Cooking', text: 'Experiment, taste, start again.' },
      { title: 'Reading', text: 'Feeding curiosity.' },
      { title: 'Adventure & travel', text: 'Planning the next departure.' },
    ],
  },

  contact: {
    title: 'Contact',
    subtitle: 'Let’s talk about your project or an opportunity.',
    emailLabel: 'Email',
    email: 'rehareharanaivo@gmail.com',
    phoneLabel: 'Phone / WhatsApp',
    phone: '+261 38 93 120 30',
    phoneHref: 'https://wa.me/261389312030',
    linkedinLabel: 'LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/rehareha-ranaivo-ratsiharinifetra-b7ab49352',
    githubLabel: 'GitHub',
    githubUrl: 'https://github.com/rehareha261',
  },

  footer: {
    rights: '© 2026 Nala Rehareha. All rights reserved.',
  },
}
