// =============================================================================
//  CONTENU FRANÇAIS  —  modifie librement ce fichier, c'est ta source de vérité.
//
//  ⚠️  À VÉRIFIER / COMPLÉTER (valeurs par défaut mises en attendant) :
//    • contact.linkedinUrl          → mets l'URL de ton LinkedIn
//    • experience[0..1].location    → lieu de Smartelia / Virtuocode
//    • experience[2].location       → lieu de Peace in Garden
//    • projects[1].results          → ajoute une métrique si tu en as une
//    • projects[2].statusBadge/done/link → ERP : statut + lien GitHub éventuel
//    • projects[3].statusBadge/done/link/results → Centre commercial : idem
//  Pour afficher « Projet privé » sur une carte : laisse  link: ''
//  Pour un lien GitHub : mets l'URL dans  link: 'https://github.com/...'
// =============================================================================

import type {
  ProjectItem,
  TechDomain,
  ExperienceItem,
  EducationItem,
  Certification,
  SoftSkill,
  Interest,
} from '../types'

// Le CV anglais est le seul à jour : il sert aussi pour le site français
// Public files live under the site base (a sub-folder on GitHub Pages)
const BASE = import.meta.env.BASE_URL
const CV_URL = `${BASE}CV_Nala_Rehareha.pdf`

export const fr = {
  meta: {
    title: 'Nala Rehareha • Portfolio',
    description:
      'Portfolio de Nala Rehareha, ingénieure IA agentique et développeuse full-stack. Projets, expériences et compétences.',
    locale: 'fr_FR',
  },

  nav: {
    projects: 'Projets',
    experience: 'Resume',
    about: 'À propos',
    soft: 'Skills',
    contact: 'Contact',
  },

  header: {
    brand: 'Nala Rehareha',
    tagline: 'Ingénieure IA agentique & full-stack',
    downloadCv: 'Télécharger CV',
    cvUrl: CV_URL,
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
  },

  hero: {
    eyebrow: 'Salama, je suis',
    name: 'Nala Rehareha',
    title: 'À propos',
    imageAlt: 'Portrait de Nala Rehareha souriante',
    portraitNote: 'Une vraie humaine, pas un agent IA xD',
    lead: 'Ingénieure IA agentique et développeuse full-stack.',
    greeting: 'Bonjour, je suis Rehareha.',
    paragraphs: [
      'Chez Smartelia, je construis des agents IA qui transforment des données produits désordonnées en catalogues marketplace, quatre fois plus vite qu’à la main. Je suis aussi étudiante en master MIAGE MBDS, et j’essaie d’apprendre le data engineering ; « j’essaie » fait beaucoup de travail dans cette phrase. Ce site est un album qui grandit : les projets que j’ai terminés et pensé à photographier, plus ceux encore en cours. J’essaie de le mettre à jour chaque mois, et oui, c’est le deuxième « j’essaie » de ce paragraphe.',
      'Quand je ne code pas, je suis au jardin, un peu comme du débogage, sauf que les plantes ne donnent jamais de message d’erreur. Sinon, je nage, je cuisine, je lis ou je prépare le prochain voyage.',
    ],
    resumeCta: 'voir mon parcours',
    resumeHref: CV_URL,
    cta: 'Me contacter',
    ctaHref: '#contact',
  },

  cover: {
    cta: 'Voir mon travail',
    ctaHref: '#projects',
  },

  projects: {
    title: 'Projets',
    role: 'Rôle',
    challenge: 'Défi',
    solution: 'Solution',
    results: 'Résultats',
    viewProject: 'Voir le projet',
    privateProject: 'Projet privé',
    items: [
      {
        org: 'Smartelia',
        icon: `${BASE}logos/smartelia.png`,
        typeBadge: 'Pro',
        statusBadge: 'En cours',
        done: false,
        title: 'Plateforme IA multi-agents de catalogues',
        role: 'Agentic AI Engineer & Full-Stack Developer',
        challenge:
          'La création manuelle des matrices catalogue produits pour Amazon et les autres marketplaces était lente et répétitive.',
        solution:
          'Plateforme IA multi-agents construite avec Claude qui automatise la production des catalogues marketplace, de la structuration des données et l’association d’images jusqu’au contenu SEO et à la génération des matrices.',
        results: 'Objectif : une production des matrices 75 % plus rapide (4×) pour les équipes Catalogue.',
        link: '',
      },
      {
        org: 'Peace in Garden',
        icon: 'spring',
        typeBadge: 'Pro',
        statusBadge: 'En cours',
        done: false,
        title: 'Site web de paysagisme',
        role: 'Ingénieur logiciel',
        challenge:
          'Concevoir un site web professionnel pour une entreprise de paysagisme opérant à travers Madagascar, avec pour objectif principal d’attirer des clients potentiels et de générer des demandes de visites gratuites sur site.',
        solution:
          'Conception et développement d’un site web responsive et orienté conversion présentant les services de paysagisme de l’entreprise, ses projets réalisés, l’expertise de l’équipe et les informations de contact. Expérience utilisateur structurée autour de présentations claires des services, de portfolios visuels et d’appels à l’action placés stratégiquement.',
        results:
          'Livraison d’une vitrine digitale professionnelle conçue pour renforcer la présence en ligne de l’entreprise, mettre en valeur son expertise et simplifier la demande de visite gratuite sur site.',
        link: '',
      },
      {
        org: 'Virtuocode',
        icon: `${BASE}logos/virtuocode.png`,
        typeBadge: 'Pro',
        statusBadge: 'Terminé',
        done: true,
        title: 'Agent de développement Monday → GitHub',
        role: 'Data & AI Engineering Intern',
        challenge:
          'Transformer les tâches Monday.com en code demandait beaucoup d’étapes manuelles.',
        solution:
          'Agent de développement IA entièrement autonome, s’appuyant sur les LLM Claude et OpenAI dans un pipeline LangGraph : analyse de code, implémentation, QA automatisée, tests navigateur et validation humaine.',
        // ⚠️ Ajoute une métrique si tu en as une.
        results:
          'Tâches Monday.com converties directement en pull requests GitHub prêtes pour la production.',
        link: '',
      },
      // --- Projet masqué : décommente ce bloc pour le réafficher ---
      /*
      {
        org: 'Projet personnel',
        icon: 'angularjs',
        typeBadge: 'Personnel',
        statusBadge: 'Terminé',
        done: true,
        title: 'Plateforme de centre commercial',
        role: 'Développeuse full-stack',
        challenge:
          'Gérer enseignes, utilisateurs et opérations d’un centre commercial avec plusieurs profils.',
        solution:
          'Plateforme multi-rôles Node.js/Express, Angular et MongoDB ; conception des API, authentification et autorisations par rôle.',
        results:
          'Gestion centralisée des enseignes et des utilisateurs avec accès différenciés par rôle.',
        link: '',
      },
      */
    ] as ProjectItem[],
  },

  tech: {
    title: 'Tech Stack',
    subtitle: 'Les technologies avec lesquelles je travaille, par domaine.',
    learnMore: 'En savoir plus',
    showLess: 'Réduire',
    techLabel: 'Technologies utilisées',
    proofLabel: 'Projets & expériences',
    close: 'Fermer',
    domains: [
      {
        title: 'IA & LLM',
        subtitle: 'Agents et orchestration',
        description:
          'Je construis des agents IA et des workflows d’orchestration de LLM, avec une couche de vérification humaine pour garantir la qualité des résultats.',
        icons: [
          { name: 'LangChain', icon: 'si:langchain' },
          { name: 'LangGraph', icon: 'si:langgraph' },
          { name: 'Gemini', icon: 'si:googlegemini' },
          { name: 'Claude', icon: 'si:anthropic' },
          { name: 'GPT', icon: 'si:openai' },
        ],
        proofs: [
          'Plateforme IA multi-agents avec Claude pour la production de catalogues marketplace (Smartelia)',
          'Pipeline SEO multilingue adaptant les contenus Amazon sur 7 marketplaces européennes (Smartelia)',
          'Outil de relecture des contenus Amazon A+ avec Gemini et LangChain (Smartelia)',
          'Agent Monday → GitHub s’appuyant sur Claude et OpenAI via LangGraph (Virtuocode)',
        ],
      },
      {
        title: 'Backend',
        subtitle: 'Développement côté serveur',
        description:
          'Je développe des services back-end et des API robustes, avec une attention particulière à la fiabilité, la sécurité et la maintenabilité du code.',
        icons: [
          { name: 'Java', icon: 'java' },
          { name: 'Python', icon: 'python' },
          { name: 'Node.js', icon: 'nodejs' },
          { name: 'Spring Boot', icon: 'spring' },
          { name: 'Django', icon: 'django' },
        ],
        proofs: [
          'ERP Achats & RH en Java/Spring Boot synchronisé avec ERPNext',
          'API REST multi-rôles en Node.js/Express avec autorisations par rôle',
        ],
      },
      {
        title: 'Frontend',
        subtitle: 'Interfaces et expériences utilisateur',
        description:
          'Je conçois des interfaces claires et réactives, du prototype à la mise en production, en soignant l’expérience utilisateur, l’accessibilité et la performance.',
        icons: [
          { name: 'React', icon: 'react' },
          { name: 'Next.js', icon: 'nextjs' },
          { name: 'Angular', icon: 'angularjs' },
          { name: 'TypeScript', icon: 'typescript' },
          { name: 'JavaScript', icon: 'javascript' },
        ],
        proofs: [
          'Interfaces de la plateforme IA multi-agents de catalogues (React, Next.js) chez Smartelia',
          'Site vitrine responsive et orienté conversion pour Peace in Garden',
          'Plateforme multi-rôles en Angular avec interfaces adaptées à chaque profil',
        ],
      },
      {
        title: 'Data & Bases de données',
        subtitle: 'Stockage et plateformes cloud',
        description:
          'Je mets en place le stockage, les pipelines et l’analyse de données, du relationnel classique aux plateformes cloud analytiques.',
        icons: [
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'Supabase', icon: 'supabase' },
          { name: 'Google Cloud SQL', icon: 'googlecloud' },
          { name: 'Google BigQuery', icon: 'si:googlebigquery' },
          { name: 'MongoDB', icon: 'mongodb' },
        ],
        proofs: [
          'Scraping web ciblé et extraction de données pour appuyer les décisions des équipes (Smartelia)',
          'Entrepôt analytique et requêtes sur Google BigQuery',
          'Bases MongoDB pour la plateforme multi-rôles',
        ],
      },
      {
        title: 'Cloud & DevOps',
        subtitle: 'Infrastructure et déploiement',
        description:
          'Je déploie et opère des applications conteneurisées sur le cloud, avec des workflows Git reproductibles et un suivi des performances.',
        icons: [
          { name: 'Docker', icon: 'docker' },
          { name: 'Google Cloud Platform', icon: 'googlecloud' },
          { name: 'Google Cloud Storage', icon: 'si:googlecloudstorage' },
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
        ],
        proofs: [
          'Stockage et traitement de fichiers via Google Cloud Storage',
          'Workflows Git/GitHub : branches, pull requests et revues de code',
        ],
      },
      {
        title: 'Outils',
        subtitle: 'Collaboration',
        description:
          'J’utilise des outils collaboratifs modernes pour fluidifier le suivi, le reporting et la communication au sein des équipes.',
        icons: [
          { name: 'Google Sheets', icon: 'si:googlesheets' },
          { name: 'Monday.com', icon: 'si:monday' },
          { name: 'Slack', icon: 'slack' },
        ],
        proofs: [
          'Automatisation du suivi budgétaire et du reporting financier avec Google Sheets',
          'Conversion des tâches Monday.com en pull requests prêtes pour la production',
          'Collaboration d’équipe et notifications via Slack',
        ],
      },
    ] as TechDomain[],
  },

  experience: {
    title: 'Expérience',
    subtitle: 'Mon parcours professionnel et mes réalisations clés.',
    achievementsLabel: 'Réalisations clés :',
    items: [
      {
        period: 'Décembre 2025 – Aujourd’hui',
        start: '2025-12',
        role: 'Agentic AI Engineer & Full-Stack Developer',
        company: 'Smartelia',
        companyUrl: 'https://smartelia.com',
        logo: `${BASE}logos/smartelia.png`,
        location: '',
        achievements: [
          'Conception d’une plateforme IA multi-agents avec Claude qui automatise la production des catalogues marketplace, de la structuration des données et l’association d’images jusqu’au contenu SEO et à la génération des matrices. Objectif : une production des matrices 75 % plus rapide (4×) pour les équipes Catalogue.',
          'Développement d’un pipeline SEO multilingue qui traduit et adapte automatiquement les contenus produits Amazon sur 7 marketplaces européennes, en appliquant les règles de conformité et en réduisant nettement le temps de production.',
          'Développement d’un outil de relecture des contenus Amazon A+ piloté par l’IA, avec Gemini et LangChain, qui automatise les workflows de relecture multi-clients et réduit fortement le temps de relecture manuelle.',
          'Scraping web ciblé et extraction de données pour appuyer les décisions, fondées sur la donnée, d’équipes transverses.',
        ],
        tags: ['Python', 'React', 'Angular', 'Next.js', 'Node.js', 'Google Sheets'],
      },
      {
        period: 'Août 2025 – Décembre 2025',
        start: '2025-08',
        end: '2025-12',
        role: 'Data & AI Engineering Intern',
        company: 'Virtuocode',
        companyUrl: 'https://virtuocode.ai',
        logo: `${BASE}logos/virtuocode.png`,
        location: '',
        achievements: [
          'Conception d’un agent de développement IA entièrement autonome qui convertit les tâches Monday.com directement en pull requests GitHub prêtes pour la production, en s’appuyant sur les LLM Claude et OpenAI dans un pipeline LangGraph, selon un workflow rigoureux en plusieurs étapes : analyse de code, implémentation, QA automatisée, tests navigateur et validation humaine.',
        ],
        tags: ['Python', 'Monday.com', 'Slack', 'LangChain', 'LangGraph'],
      },
      {
        period: 'Janvier 2024 – Août 2025',
        start: '2024-01',
        end: '2025-08',
        role: 'Project Coordinator',
        company: 'Peace in Garden',
        location: '', // ⚠️ à préciser (laissé vide comme les deux autres postes)
        achievements: [
          'Définition et mise en place des lignes directrices de la stratégie de communication pour aligner l’équipe, et pilotage de bout en bout de la planification et de l’organisation des événements.',
          'Automatisation du suivi budgétaire et du reporting financier avec Google Sheets et des outils intégrés, pour fluidifier les workflows et réduire les tâches manuelles.',
        ],
        tags: ['Google Sheets', 'Automatisation', 'Gestion de projet'],
      },
    ] as ExperienceItem[],
  },

  education: {
    title: 'Formation & certifications',
    subtitle: 'Parcours académique et certifications.',
    educationLabel: 'Formation',
    certificationsLabel: 'Certifications',
    verifyLabel: 'Vérifier',
    items: [
      {
        period: '2025 – Aujourd’hui',
        degree: 'Master Informatique MIAGE – MBDS',
        school: 'Université Côte d’Azur',
        schoolUrl: 'https://univ-cotedazur.fr',
        logo: `${BASE}logos/uca.png`,
        highlight: '', // ⚠️ ajoute une distinction si tu en as une (ex. « Major de promotion »)
        details: [
          'Parcours MBDS (Mobiquité, Big Data et Intégration de Systèmes) : Big Data, data engineering et analyse de données.',
          'Cloud, DevOps, administration IT, développement back-end et front-end, IoT et cybersécurité.',
          'Services web avancés (web sémantique, ontologies, orchestration), développement mobile et gestion de projet agile.',
        ],
      },
      {
        period: 'Sept. 2022 – Déc. 2025',
        degree: 'Licence Informatique, option Développement',
        school: 'IT University Madagascar',
        schoolUrl: 'https://www.ituniversity.mg',
        logo: `${BASE}logos/it-university.png`,
        highlight: '',
        details: [
          'Fondamentaux du génie logiciel, des algorithmes et de la conception de systèmes.',
          'Parcours complet couvrant le développement full-stack (web et bases de données).',
        ],
      },
    ] as EducationItem[],
    certifications: [
      {
        period: 'Octobre 2026',
        name: 'EF SET English Certificate (C2 Proficient)',
        issuer: 'EF SET',
        details: [
          'Niveau C2 (Proficient) — le plus haut niveau de l’échelle CECR.',
          'Maîtrise opérationnelle complète de l’anglais écrit et oral.',
        ],
        url: 'https://cert.efset.org/fr/38SPU4',
      },
    ] as Certification[],
  },

  soft: {
    title: 'Skills & Centres d’intérêt',
    blank: 'Cette page est volontairement laissée vide pour le moment',
    subtitle: 'Ce que j’apporte au-delà du code.',
    skillsLabel: 'Soft skills',
    interestsTitle: 'Centres d’intérêt',
    interestsLabel: 'Quand je ne code pas, on me retrouve souvent à :',
    skills: [
      {
        title: 'Collaboration',
        text: 'Je travaille de façon fluide avec les équipes produit, design et métier.',
      },
      {
        title: 'Communication',
        text: 'Je traduis des concepts techniques complexes en messages clairs et accessibles.',
      },
      {
        title: 'Résolution de problèmes',
        text: 'Je décompose les défis, je pèse les compromis et je livre des solutions pragmatiques.',
      },
    ] as SoftSkill[],
    interests: [
      { title: 'Jardinage', text: 'Du débogage sans message d’erreur.' },
      { title: 'Natation', text: 'Pour garder l’esprit clair.' },
      { title: 'Cuisine', text: 'Expérimenter, goûter, recommencer.' },
      { title: 'Lecture', text: 'Nourrir la curiosité.' },
      { title: 'Aventure & voyages', text: 'Préparer le prochain départ.' },
    ] as Interest[],
  },

  contact: {
    title: 'Contact',
    subtitle: 'Discutons de votre projet ou d’une opportunité.',
    emailLabel: 'Email',
    email: 'rehareharanaivo@gmail.com',
    phoneLabel: 'Téléphone / WhatsApp',
    phone: '+261 38 93 120 30',
    phoneHref: 'https://wa.me/261389312030',
    linkedinLabel: 'LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/rehareha-ranaivo-ratsiharinifetra-b7ab49352',
    githubLabel: 'GitHub',
    githubUrl: 'https://github.com/rehareha261',
  },

  footer: {
    rights: '© 2026 Nala Rehareha. Tous droits réservés.',
  },
}

export type Content = typeof fr
