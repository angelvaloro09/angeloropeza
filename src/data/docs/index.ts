import { cppJsonDoc } from './cpp-json';
import { cppHttpClientDoc } from './cpp-http-client';
import { etchioGuiDoc } from './etchio-gui';
import type { LibraryDoc, LibraryDocSlug } from './types';

export const libraryDocs: LibraryDoc[] = [cppJsonDoc, cppHttpClientDoc, etchioGuiDoc];

export const LIBRARY_DOC_SLUGS: LibraryDocSlug[] = libraryDocs.map((d) => d.slug);

export function getLibraryDoc(slug: string): LibraryDoc | undefined {
  return libraryDocs.find((d) => d.slug === slug);
}

export function getAdjacentDocs(slug: string): { prev: LibraryDoc; next: LibraryDoc } {
  const index = libraryDocs.findIndex((d) => d.slug === slug);
  if (index === -1) {
    return { prev: libraryDocs[libraryDocs.length - 1], next: libraryDocs[0] };
  }
  return {
    prev: libraryDocs[(index - 1 + libraryDocs.length) % libraryDocs.length],
    next: libraryDocs[(index + 1) % libraryDocs.length],
  };
}

export type {
  CodeLang,
  CodeTab,
  DocBlock,
  DocSection,
  DocTable,
  L,
  LibraryDoc,
  LibraryDocSlug,
} from './types';
