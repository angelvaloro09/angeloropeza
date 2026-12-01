import type { Lang } from '@/data/profile';

export interface AboutCopy {
  pageTitle: string;
  pageDescription: string;
  backHome: string;
  eyebrow: string;
  title: { before: string; accent: string };
  githubLabel: string;
  linkedinLabel: string;
  projectsCta: string;
  ctaHeading: string;
  ctaBody: string;
  ctaButton: string;
}

export const aboutCopy: Record<Lang, AboutCopy> = {
  es: {
    pageTitle: 'Sobre mí — Angel Oropeza',
    pageDescription:
      'Trayectoria académica en el IPN, trabajo freelance, stack tecnológico y formación de Angel Oropeza.',
    backHome: 'Volver al inicio',
    eyebrow: 'Perfil y formación',
    title: { before: 'Sobre ', accent: 'mí' },
    githubLabel: 'Perfil de GitHub de Angel Oropeza',
    linkedinLabel: 'Perfil de LinkedIn de Angel Oropeza',
    projectsCta: 'Ver proyectos',
    ctaHeading: '¿Construimos algo juntos?',
    ctaBody: 'Si tienes un proyecto, una vacante o quieres platicar sobre sistemas, backend o web, escríbeme directo.',
    ctaButton: 'Ir a contacto',
  },
  en: {
    pageTitle: 'About — Angel Oropeza',
    pageDescription:
      'Academic path at IPN, freelance work, technical stack, and formal education of Angel Oropeza.',
    backHome: 'Back to home',
    eyebrow: 'Profile & background',
    title: { before: 'About ', accent: 'me' },
    githubLabel: 'Angel Oropeza GitHub profile',
    linkedinLabel: 'Angel Oropeza LinkedIn profile',
    projectsCta: 'View projects',
    ctaHeading: 'Want to build something together?',
    ctaBody: 'If you have a project, an opening, or want to talk systems, backend, or web, reach out directly.',
    ctaButton: 'Go to contact',
  },
};
