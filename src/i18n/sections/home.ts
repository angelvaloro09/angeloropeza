import type { Lang } from '@/data/profile';

export interface HomeCopy {
  featured: {
    eyebrow: string;
    title: { before: string; accent: string };
    intro: string;
    viewCase: string;
    viewCaseAria: (title: string) => string;
    viewAll: (count: number) => string;
    freelance: string;
    stackLabel: string;
  };
  explore: {
    heading: string;
    tools: {
      eyebrow: string;
      title: string;
      description: (count: number) => string;
      cta: string;
      docsCta: string;
    };
    about: {
      eyebrow: string;
      title: string;
      description: (techCount: number) => string;
      cta: string;
    };
  };
}

export const homeCopy: Record<Lang, HomeCopy> = {
  es: {
    featured: {
      eyebrow: 'Trabajo seleccionado',
      title: { before: 'Cosas que he ', accent: 'construido' },
      intro: 'Cuatro proyectos representativos entre web, backend empresarial, móvil y sistemas. El archivo completo vive en Proyectos.',
      viewCase: 'Ver caso',
      viewCaseAria: (title) => `Ver caso de ${title}`,
      viewAll: (count) => `Ver los ${count} proyectos`,
      freelance: 'Freelance',
      stackLabel: 'Tecnologías',
    },
    explore: {
      heading: 'Explorar más del portafolio',
      tools: {
        eyebrow: 'Código abierto y comunidad',
        title: 'Herramientas',
        description: (count) =>
          `${count} librerías en C/C++, bibliotecas abiertas para estudiantes y experimentos de compiladores con instalación y documentación.`,
        cta: 'Explorar herramientas',
        docsCta: 'Ver documentación',
      },
      about: {
        eyebrow: 'Perfil técnico',
        title: 'Sobre mí y stack',
        description: (techCount) =>
          `Trayectoria en el IPN y freelance, mapa curricular oficial de CECyT 3 y UPIICSA, y ${techCount} tecnologías ordenadas por área.`,
        cta: 'Ver trayectoria y stack',
      },
    },
  },
  en: {
    featured: {
      eyebrow: 'Selected work',
      title: { before: 'Things I have ', accent: 'built' },
      intro: 'Four representative builds across web, enterprise backend, mobile, and systems. The full archive lives in Projects.',
      viewCase: 'View case',
      viewCaseAria: (title) => `View case study for ${title}`,
      viewAll: (count) => `View all ${count} projects`,
      freelance: 'Freelance',
      stackLabel: 'Technologies',
    },
    explore: {
      heading: 'Explore more of the portfolio',
      tools: {
        eyebrow: 'Open source & community',
        title: 'Tools',
        description: (count) =>
          `${count} C/C++ libraries, open textbooks for students, and compiler experiments with quick-start commands and docs.`,
        cta: 'Explore tools',
        docsCta: 'Read library docs',
      },
      about: {
        eyebrow: 'Engineering profile',
        title: 'About & stack',
        description: (techCount) =>
          `Path across IPN and freelance work, official CECyT 3 and UPIICSA study plans, and ${techCount} technologies grouped by discipline.`,
        cta: 'View path & stack',
      },
    },
  },
};
