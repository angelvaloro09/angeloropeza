import type { Lang } from '@/data/profile';
import type { ToolCategory } from '@/data/tools';

export interface ToolsCopy {
  pageTitle: string;
  pageDescription: string;
  eyebrow: string;
  title: { before: string; accent: string };
  intro: string;
  filterLabel: string;
  categories: Record<'all' | ToolCategory, string>;
  statusLabels: { building: string; concept: string };
  highlightsLabel: string;
  installLabel: string;
  copySnippet: string;
  copied: string;
  viewCode: string;
  docs: string;
  seeCase: string;
  privateCode: string;
  backHome: string;
  stackLabel: string;
  showingCount: (count: number) => string;
  copyAriaLabel: (name: string) => string;
  viewCodeAriaLabel: (name: string) => string;
  docsAriaLabel: (name: string) => string;
  seeCaseAriaLabel: (name: string) => string;
}

export const toolsCopy: Record<Lang, ToolsCopy> = {
  es: {
    pageTitle: 'Herramientas — Angel Oropeza',
    pageDescription:
      'Librerías de código abierto en C++17, recursos educativos y herramientas construidas para la comunidad.',
    eyebrow: 'Herramientas y código abierto',
    title: { before: 'Para la ', accent: 'comunidad' },
    intro:
      'Librerías en C/C++, plataformas abiertas para estudiantes y experimentos de compiladores que he construido para resolver problemas reales.',
    filterLabel: 'Filtrar herramientas por categoría',
    categories: {
      all: 'Todas',
      libraries: 'Librerías C/C++',
      community: 'Comunidad y estudio',
      languages: 'Lenguajes',
    },
    statusLabels: {
      building: 'En construcción',
      concept: 'En diseño',
    },
    highlightsLabel: 'Lo que incluye',
    installLabel: 'Inicio rápido',
    copySnippet: 'Copiar comando',
    copied: 'Copiado',
    viewCode: 'Ver código',
    docs: 'Documentación',
    seeCase: 'Ver caso',
    privateCode: 'Código privado',
    backHome: 'Volver al portafolio',
    stackLabel: 'Tecnologías',
    showingCount: (count: number) =>
      count === 1 ? 'Mostrando 1 herramienta' : `Mostrando ${count} herramientas`,
    copyAriaLabel: (name: string) => `Copiar comando de ${name}`,
    viewCodeAriaLabel: (name: string) => `Ver código de ${name}`,
    docsAriaLabel: (name: string) => `Documentación de ${name}`,
    seeCaseAriaLabel: (name: string) => `Ver caso de ${name}`,
  },
  en: {
    pageTitle: 'Tools — Angel Oropeza',
    pageDescription:
      'Open-source C++17 libraries, educational resources, and tools built for the developer and student community.',
    eyebrow: 'Tools & Open Source',
    title: { before: 'Built for the ', accent: 'community' },
    intro:
      'C/C++ libraries, open educational platforms for students, and compiler experiments built to solve real-world problems.',
    filterLabel: 'Filter tools by category',
    categories: {
      all: 'All',
      libraries: 'C/C++ Libraries',
      community: 'Community & Learning',
      languages: 'Languages',
    },
    statusLabels: {
      building: 'Building',
      concept: 'Concept',
    },
    highlightsLabel: 'Key highlights',
    installLabel: 'Quick start',
    copySnippet: 'Copy command',
    copied: 'Copied',
    viewCode: 'View code',
    docs: 'Docs',
    seeCase: 'See case',
    privateCode: 'Private code',
    backHome: 'Back to portfolio',
    stackLabel: 'Tech stack',
    showingCount: (count: number) =>
      count === 1 ? 'Showing 1 tool' : `Showing ${count} tools`,
    copyAriaLabel: (name: string) => `Copy command for ${name}`,
    viewCodeAriaLabel: (name: string) => `View code for ${name}`,
    docsAriaLabel: (name: string) => `Docs for ${name}`,
    seeCaseAriaLabel: (name: string) => `See case for ${name}`,
  },
};
