import type { Lang } from '@/data/profile';

export const ui = {
  es: {
    nav: {
      label: 'Navegación principal',
      mobileLabel: 'Menú móvil',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      home: 'Inicio',
      projects: 'Proyectos',
      tools: 'Herramientas',
      docs: 'Docs',
      about: 'Sobre mí',
      contact: 'Contacto',
      switchLangLabel: 'Cambiar idioma a inglés',
    },
    themeToggle: {
      label: 'Cambiar esquema de color',
      toDark: 'Cambiar a tema oscuro',
      toLight: 'Cambiar a tema claro',
    },
    contact: 'Hablemos',
    path: 'Trayectoria',
    footer: {
      builtWith: 'Hecho con Astro',
      navLabel: 'Navegación del pie',
      backToTop: 'Volver arriba ↑',
    },
    notFound: {
      pageTitle: 'Página no encontrada — Angel Oropeza',
      pageDescription: 'La ruta solicitada no existe en el portafolio.',
      code: 'Error 404',
      heading: 'Esta página no existe en el cuaderno.',
      message: 'Es posible que el enlace haya cambiado al reorganizar las rutas del portafolio.',
      backHome: 'Ir al inicio',
      browseProjects: 'Ver proyectos',
      browseTools: 'Ver herramientas',
      browseDocs: 'Ver documentación',
    },
  },
  en: {
    nav: {
      label: 'Primary navigation',
      mobileLabel: 'Mobile menu',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      home: 'Home',
      projects: 'Projects',
      tools: 'Tools',
      docs: 'Docs',
      about: 'About',
      contact: 'Contact',
      switchLangLabel: 'Switch language to Spanish',
    },
    themeToggle: {
      label: 'Toggle color scheme',
      toDark: 'Switch to dark theme',
      toLight: 'Switch to light theme',
    },
    contact: "Let's talk",
    path: 'Path',
    footer: {
      builtWith: 'Built with Astro',
      navLabel: 'Footer navigation',
      backToTop: 'Back to top ↑',
    },
    notFound: {
      pageTitle: 'Page not found — Angel Oropeza',
      pageDescription: 'The requested route does not exist on this portfolio.',
      code: 'Error 404',
      heading: 'This page is not in the sketchbook.',
      message: 'The link may have moved after reorganizing the portfolio routes.',
      backHome: 'Go home',
      browseProjects: 'Browse projects',
      browseTools: 'Browse tools',
      browseDocs: 'Read docs',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];
export const other = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
