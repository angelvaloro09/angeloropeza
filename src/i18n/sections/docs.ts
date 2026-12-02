import type { Lang } from '@/data/profile';

export interface DocsCopy {
  hubPageTitle: string;
  hubPageDescription: string;
  hubEyebrow: string;
  hubTitle: { before: string; accent: string };
  hubIntro: string;
  backHome: string;
  backToDocs: string;
  breadcrumbLabel: string;
  home: string;
  docs: string;
  readDocs: string;
  readDocsAria: (name: string) => string;
  onThisPage: string;
  tocMobileToggle: string;
  otherLibraries: string;
  copyCode: string;
  copied: string;
  copyCodeAria: (label: string) => string;
  version: string;
  license: string;
  language: string;
  status: string;
  statusLabels: { shipped: string; building: string };
  publicRepo: string;
  privateRepo: string;
  externalApiRef: string;
  seeProjectCase: string;
  requirementsHeading: string;
  quickInstallHeading: string;
  sectionsCount: (n: number) => string;
  prevDoc: string;
  nextDoc: string;
  paginationLabel: string;
  jumpToSection: (title: string) => string;
  calloutLabels: { note: string; tip: string; warning: string };
  apiParams: string;
  apiReturns: string;
  apiDefault: string;
  apiThrows: string;
  apiNotes: string;
  apiToggleDefault: (count: number) => string;
}

export const docsCopy: Record<Lang, DocsCopy> = {
  es: {
    hubPageTitle: 'Documentación de librerías — Angel Oropeza',
    hubPageDescription:
      'Guías de integración, ejemplos prácticos y referencia de API para cpp-json, cpp-http-client y Etchio GUI.',
    hubEyebrow: 'Documentación técnica',
    hubTitle: { before: 'Guías de ', accent: 'librerías' },
    hubIntro:
      'Documentación práctica escrita desde las cabeceras, ejemplos y suites de pruebas reales de cada repositorio para integrar sin tropiezos.',
    backHome: 'Volver al inicio',
    backToDocs: 'Todas las guías',
    breadcrumbLabel: 'Ruta de navegación',
    home: 'Inicio',
    docs: 'Docs',
    readDocs: 'Abrir documentación',
    readDocsAria: (name) => `Abrir documentación de ${name}`,
    onThisPage: 'En esta página',
    tocMobileToggle: 'Índice de la guía',
    otherLibraries: 'Otras librerías',
    copyCode: 'Copiar',
    copied: 'Copiado',
    copyCodeAria: (label) => `Copiar bloque de código: ${label}`,
    version: 'Versión',
    license: 'Licencia',
    language: 'Estándar',
    status: 'Estado',
    statusLabels: {
      shipped: 'Estable',
      building: 'En desarrollo activo',
    },
    publicRepo: 'Repositorio en GitHub',
    privateRepo: 'Repositorio privado',
    externalApiRef: 'API.md en GitHub',
    seeProjectCase: 'Ver ficha del proyecto',
    requirementsHeading: 'Requisitos y alcance',
    quickInstallHeading: 'Instalación rápida',
    sectionsCount: (n) => (n === 1 ? '1 sección' : `${n} secciones`),
    prevDoc: 'Guía anterior',
    nextDoc: 'Siguiente guía',
    paginationLabel: 'Navegación entre guías',
    jumpToSection: (title) => `Ir a la sección ${title}`,
    calloutLabels: {
      note: 'Nota',
      tip: 'Consejo práctico',
      warning: 'Aviso importante',
    },
    apiParams: 'Parámetros',
    apiReturns: 'Retorno',
    apiDefault: 'Por defecto',
    apiThrows: 'Lanza',
    apiNotes: 'Notas',
    apiToggleDefault: (count) => `Mostrar / ocultar métodos (${count})`,
  },
  en: {
    hubPageTitle: 'Library Documentation — Angel Oropeza',
    hubPageDescription:
      'Integration guides, practical examples, and API references for cpp-json, cpp-http-client, and Etchio GUI.',
    hubEyebrow: 'Technical documentation',
    hubTitle: { before: 'Library ', accent: 'guides' },
    hubIntro:
      'Practical documentation derived directly from each repository’s public headers, examples, and test suites so you can integrate without guesswork.',
    backHome: 'Back to home',
    backToDocs: 'All library docs',
    breadcrumbLabel: 'Breadcrumb',
    home: 'Home',
    docs: 'Docs',
    readDocs: 'Read documentation',
    readDocsAria: (name) => `Open documentation for ${name}`,
    onThisPage: 'On this page',
    tocMobileToggle: 'Guide contents',
    otherLibraries: 'Other libraries',
    copyCode: 'Copy',
    copied: 'Copied',
    copyCodeAria: (label) => `Copy code block: ${label}`,
    version: 'Version',
    license: 'License',
    language: 'Standard',
    status: 'Status',
    statusLabels: {
      shipped: 'Stable',
      building: 'Active development',
    },
    publicRepo: 'GitHub repository',
    privateRepo: 'Private repository',
    externalApiRef: 'API.md on GitHub',
    seeProjectCase: 'View project sheet',
    requirementsHeading: 'Requirements & scope',
    quickInstallHeading: 'Quick setup',
    sectionsCount: (n) => (n === 1 ? '1 section' : `${n} sections`),
    prevDoc: 'Previous guide',
    nextDoc: 'Next guide',
    paginationLabel: 'Documentation pagination',
    jumpToSection: (title) => `Jump to section ${title}`,
    calloutLabels: {
      note: 'Note',
      tip: 'Practical tip',
      warning: 'Important notice',
    },
    apiParams: 'Parameters',
    apiReturns: 'Returns',
    apiDefault: 'Default',
    apiThrows: 'Throws',
    apiNotes: 'Notes',
    apiToggleDefault: (count) => `Show / hide methods (${count})`,
  },
};
