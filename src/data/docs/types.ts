import type { TechId } from '@/data/stack';

export type L = { es: string; en: string };

export type CodeLang =
  | 'cpp'
  | 'c'
  | 'cmake'
  | 'bash'
  | 'xml'
  | 'makefile'
  | 'rust'
  | 'python'
  | 'text';

export interface CodeTab {
  id: string;
  label: L;
  lang: CodeLang;
  filename?: string;
  code: string;
  caption?: L;
}

export interface DocTable {
  id: string;
  caption: L;
  headers: L[];
  rows: Array<{
    cells: Array<string | L>;
    monoFirst?: boolean;
  }>;
}

export interface ApiParam {
  name: string;
  detail: L;
}

export interface ApiEntry {
  signature: string;
  badge?: L;
  description: L;
  params?: ApiParam[];
  returns?: L;
  defaultValue?: string;
  throws?: L;
  notes?: L;
}

export type DocBlock =
  | { type: 'paragraph'; text: L }
  | { type: 'subhead'; text: L; lead?: L }
  | { type: 'list'; items: L[] }
  | { type: 'code'; lang: CodeLang; title?: L; filename?: string; code: string }
  | { type: 'tabs'; id: string; ariaLabel: L; tabs: CodeTab[] }
  | { type: 'table'; table: DocTable }
  | {
      type: 'apiList';
      id?: string;
      title?: L;
      lead?: L;
      collapsible?: boolean;
      defaultOpen?: boolean;
      summaryLabel?: L;
      entries: ApiEntry[];
    }
  | { type: 'callout'; kind: 'note' | 'tip' | 'warning'; title: L; text: L };

export interface DocSection {
  id: string;
  title: L;
  lead?: L;
  blocks: DocBlock[];
}

export type LibraryDocSlug = 'cpp-json' | 'cpp-http-client' | 'etchio-gui';

export interface LibraryDoc {
  slug: LibraryDocSlug;
  name: string;
  version: string;
  license: string;
  language: string;
  status: 'shipped' | 'building';
  visibility: 'public' | 'private';
  stack: TechId[];
  repoUrl?: string;
  externalApiUrl?: string;
  projectSlug?: string;
  tagline: L;
  summary: L;
  requirements: L[];
  sections: DocSection[];
}
