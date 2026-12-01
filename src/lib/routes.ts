import type { Lang } from '@/data/profile';
import { t } from '@/i18n/ui';

export const LOCALES = ['es', 'en'] as const;
export const DEFAULT_LOCALE: Lang = 'es';

export function normalizePagePath(pagePath = ''): string {
  const clean = pagePath.replace(/^\/+|\/+$/g, '');
  return clean ? `${clean}/` : '';
}

export function homePath(lang: Lang): string {
  return `/${lang}/`;
}

export function projectsPath(lang: Lang): string {
  return `/${lang}/projects/`;
}

export function projectPath(lang: Lang, slug: string): string {
  return `/${lang}/projects/${slug}/`;
}

export function toolsPath(lang: Lang): string {
  return `/${lang}/tools/`;
}

export function aboutPath(lang: Lang): string {
  return `/${lang}/about/`;
}

export function contactPath(lang: Lang): string {
  return `/${lang}/#contact`;
}

export function switchLangPath(pagePath: string, targetLang: Lang): string {
  return `/${targetLang}/${normalizePagePath(pagePath)}`;
}

export function buildSeoUrls(site: URL, lang: Lang, pagePath = '') {
  const normalized = normalizePagePath(pagePath);
  const canonical = new URL(`/${lang}/${normalized}`, site).href;
  const esUrl = new URL(`/es/${normalized}`, site).href;
  const enUrl = new URL(`/en/${normalized}`, site).href;
  return { canonical, esUrl, enUrl };
}

export type NavKey = 'projects' | 'tools' | 'about' | 'contact';

export interface NavItem {
  key: NavKey;
  href: string;
  label: string;
  active: boolean;
}

export function isNavActive(pagePath: string, key: NavKey): boolean {
  const normalized = normalizePagePath(pagePath);
  if (key === 'projects') return normalized.startsWith('projects');
  if (key === 'tools') return normalized.startsWith('tools');
  if (key === 'about') return normalized.startsWith('about');
  return false;
}

export function getNavItems(lang: Lang, pagePath = ''): NavItem[] {
  const tr = t(lang);
  return [
    {
      key: 'projects',
      href: projectsPath(lang),
      label: tr.nav.projects,
      active: isNavActive(pagePath, 'projects'),
    },
    {
      key: 'tools',
      href: toolsPath(lang),
      label: tr.nav.tools,
      active: isNavActive(pagePath, 'tools'),
    },
    {
      key: 'about',
      href: aboutPath(lang),
      label: tr.nav.about,
      active: isNavActive(pagePath, 'about'),
    },
    {
      key: 'contact',
      href: contactPath(lang),
      label: tr.nav.contact,
      active: false,
    },
  ];
}
