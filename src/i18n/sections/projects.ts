import type { Lang, ProjectArea, ProjectStatus } from '@/data/profile';

export interface ProjectsCopy {
  pageTitle: string;
  pageDescription: string;
  backHome: string;
  eyebrow: string;
  title: { before: string; accent: string };
  intro: string;
  filterLabel: string;
  filters: Record<'all' | ProjectArea, string>;
  showingCount: (count: number) => string;
  pluralPrefix: string;
  pluralSuffix: string;
  catalogHeading: string;
  viewDetails: string;
  viewDetailsAria: (title: string) => string;
  caseBadge: string;
  freelance: string;
  backendTag: string;
  stackLabel: string;
  status: Record<ProjectStatus, string>;
  viewCode: string;
  viewLive: string;
  privateCode: string;
  baseCredit: string;
  alt: {
    screenshot: (title: string) => string;
    comp: (title: string, note: string) => string;
    shot: (title: string, n: number) => string;
    artBrick: string;
    artCrowd: string;
    appIcon: (name: string) => string;
  };
  detail: {
    breadcrumbLabel: string;
    home: string;
    projects: string;
    backToProjects: string;
    overviewHeading: string;
    galleryHeading: string;
    highlightsHeading: string;
    stackHeading: string;
    metaHeading: string;
    role: string;
    year: string;
    kind: string;
    alsoInTools: string;
    seeInTools: string;
    readDocs: string;
    prevProject: string;
    nextProject: string;
    paginationLabel: string;
  };
}

export const projectsCopy: Record<Lang, ProjectsCopy> = {
  es: {
    pageTitle: 'Proyectos — Angel Oropeza',
    pageDescription:
      'Catálogo completo de proyectos web, backend empresarial, aplicaciones móviles y sistemas construidos por Angel Oropeza.',
    backHome: 'Volver al inicio',
    eyebrow: 'Archivo de trabajo',
    title: { before: 'Todos los ', accent: 'proyectos' },
    intro: 'Cada producto, API, aplicación móvil y experimento de sistemas en un catálogo filtrable con su ficha técnica.',
    filterLabel: 'Filtrar proyectos por área',
    filters: {
      all: 'Todos',
      web: 'Web y producto',
      backend: 'Backend y APIs',
      systems: 'Sistemas',
      apps: 'Móvil y apps',
    },
    showingCount: (count: number) =>
      count === 1 ? 'Mostrando 1 proyecto' : `Mostrando ${count} proyectos`,
    pluralPrefix: 'Mostrando ',
    pluralSuffix: ' proyectos',
    catalogHeading: 'Catálogo de proyectos',
    viewDetails: 'Ver ficha',
    viewDetailsAria: (title) => `Ver ficha completa de ${title}`,
    caseBadge: 'Caso',
    freelance: 'Freelance',
    backendTag: 'Backend',
    stackLabel: 'Tecnologías',
    status: { shipped: 'Publicado', building: 'En construcción', concept: 'Concepto' },
    viewCode: 'Ver código',
    viewLive: 'Ver sitio',
    privateCode: 'Código privado',
    baseCredit: 'Ilustraciones: equipo BASE',
    alt: {
      screenshot: (t) => `Captura de ${t}`,
      comp: (t, note) => `${t}: ${note}`,
      shot: (t, n) => `${t}, captura adicional ${n}`,
      artBrick: 'Ilustración de BASE: una mano coloca un ladrillo rojo sobre otros',
      artCrowd: 'Ilustración de BASE: contorno de un grupo de personas',
      appIcon: (name) => `Ícono de ${name}`,
    },
    detail: {
      breadcrumbLabel: 'Ruta de navegación',
      home: 'Inicio',
      projects: 'Proyectos',
      backToProjects: 'Todos los proyectos',
      overviewHeading: 'Descripción del proyecto',
      galleryHeading: 'Capturas y maquetas',
      highlightsHeading: 'Datos verificados del sistema',
      stackHeading: 'Stack utilizado',
      metaHeading: 'Ficha técnica',
      role: 'Rol',
      year: 'Año',
      kind: 'Tipo',
      alsoInTools: 'También listado en el catálogo de herramientas',
      seeInTools: 'Ver en Herramientas',
      readDocs: 'Leer documentación',
      prevProject: 'Proyecto anterior',
      nextProject: 'Siguiente proyecto',
      paginationLabel: 'Navegación entre proyectos',
    },
  },
  en: {
    pageTitle: 'Projects — Angel Oropeza',
    pageDescription:
      'Complete catalog of web products, enterprise backends, mobile apps, and systems built by Angel Oropeza.',
    backHome: 'Back to home',
    eyebrow: 'Work archive',
    title: { before: 'All ', accent: 'projects' },
    intro: 'Every web product, API, mobile app, and systems experiment in a filterable catalog with its own detail page.',
    filterLabel: 'Filter projects by area',
    filters: {
      all: 'All',
      web: 'Web & Product',
      backend: 'Backend & APIs',
      systems: 'Systems',
      apps: 'Mobile & Apps',
    },
    showingCount: (count: number) =>
      count === 1 ? 'Showing 1 project' : `Showing ${count} projects`,
    pluralPrefix: 'Showing ',
    pluralSuffix: ' projects',
    catalogHeading: 'Project catalog',
    viewDetails: 'View details',
    viewDetailsAria: (title) => `View full details for ${title}`,
    caseBadge: 'Case study',
    freelance: 'Freelance',
    backendTag: 'Backend',
    stackLabel: 'Technologies',
    status: { shipped: 'Shipped', building: 'In progress', concept: 'Concept' },
    viewCode: 'View code',
    viewLive: 'View live',
    privateCode: 'Private code',
    baseCredit: 'Illustrations: BASE team',
    alt: {
      screenshot: (t) => `Screenshot of ${t}`,
      comp: (t, note) => `${t}: ${note}`,
      shot: (t, n) => `${t}, extra screenshot ${n}`,
      artBrick: 'BASE illustration: a hand places a red brick on top of others',
      artCrowd: 'BASE illustration: outline of a group of people',
      appIcon: (name) => `${name} app icon`,
    },
    detail: {
      breadcrumbLabel: 'Breadcrumb',
      home: 'Home',
      projects: 'Projects',
      backToProjects: 'All projects',
      overviewHeading: 'Project overview',
      galleryHeading: 'Screenshots & mockups',
      highlightsHeading: 'Verified system facts',
      stackHeading: 'Tech stack',
      metaHeading: 'Project sheet',
      role: 'Role',
      year: 'Year',
      kind: 'Kind',
      alsoInTools: 'Also featured in the tools catalog',
      seeInTools: 'See in Tools',
      readDocs: 'Read documentation',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      paginationLabel: 'Project pagination',
    },
  },
};
