import type { TechId } from './stack';
import { getProjectBySlug, type ProjectStatus } from './projects';

type L = { es: string; en: string };

export type ToolCategory = 'libraries' | 'community' | 'languages';
export type ToolStatus = ProjectStatus;

export interface CommunityTool {
  slug: string;
  name: string;
  year: string;
  version?: string;
  license?: string;
  category: ToolCategory;
  status: ToolStatus;
  kind: L;
  summary: L;
  highlights: L[];
  stack: TechId[];
  installSnippet?: string;
  /** Canonical project slug when this tool also has a dedicated project page. */
  projectSlug?: string;
  /** Canonical library documentation slug when documented under /{lang}/docs/{slug}/. */
  docsSlug?: string;
  links: {
    repo?: string;
    docs?: string;
  };
}

interface ProjectToolOptions {
  category: ToolCategory;
  kind?: L;
  highlights?: L[];
  installSnippet?: string;
  docs?: string;
  docsSlug?: string;
}

function fromProject(slug: string, extra: ProjectToolOptions): CommunityTool {
  const project = getProjectBySlug(slug);
  if (!project) {
    throw new Error(`[tools.ts] Missing project for slug: "${slug}"`);
  }
  return {
    slug: project.slug,
    name: project.title,
    year: project.year,
    category: extra.category,
    status: project.status,
    kind: extra.kind ?? project.kind,
    summary: project.summary,
    highlights: extra.highlights ?? project.highlights ?? [],
    stack: project.stack,
    installSnippet: extra.installSnippet,
    projectSlug: project.slug,
    docsSlug: extra.docsSlug,
    links: {
      repo: project.links.repo,
      docs: extra.docs,
    },
  };
}

export const communityTools: CommunityTool[] = [
  {
    slug: 'cpp-json',
    name: 'cpp-json',
    year: '2026',
    version: 'v1.0.0',
    license: 'MIT',
    category: 'libraries',
    status: 'shipped',
    kind: {
      es: 'Librería C++17 · Parser & Serializador JSON',
      en: 'C++17 Library · JSON Parser & Serializer',
    },
    summary: {
      es: 'Librería ligera de C++17 sin dependencias externas para parsear, mapear a clases y serializar JSON conforme a RFC 8259. Diseñada para compilaciones rápidas, lectura segura sin mutaciones ocultas y diagnósticos exactos por línea y columna.',
      en: 'Lightweight, zero-dependency C++17 library for parsing, mapping to classes, and serializing JSON in compliance with RFC 8259. Built for fast compile times, safe reads without silent mutations, and line/column diagnostics.',
    },
    highlights: [
      {
        es: 'JsonValue compacto de 16 bytes (64 bits) con JsonObject contiguo que preserva el orden de inserción',
        en: 'Compact 16-byte JsonValue (64-bit) with insertion-ordered contiguous JsonObject storage',
      },
      {
        es: 'Validación estricta UTF-8 (RFC 3629) y transcodificación UTF-16 LE/BE, UTF-32 LE/BE, Latin-1 y Windows-1252',
        en: 'Strict UTF-8 validation (RFC 3629) and UTF-16 LE/BE, UTF-32 LE/BE, Latin-1, and Windows-1252 transcoding',
      },
      {
        es: 'Módulo opt-in JsonCodec (as<T>(), JSON_DEFINE_TYPE), JSON Pointer (RFC 6901) y escritor streaming JsonWriter',
        en: 'Opt-in JsonCodec (as<T>(), JSON_DEFINE_TYPE), JSON Pointer (RFC 6901), and DOM-less streaming JsonWriter',
      },
      {
        es: 'Distribución por CMake FetchContent, Makefile o amalgamación de 2 archivos (json.hpp + json.cpp)',
        en: 'CMake FetchContent, Makefile, or drop-in 2-file amalgamation (json.hpp + json.cpp)',
      },
    ],
    stack: ['cpp', 'cmake'],
    installSnippet: 'git clone https://github.com/angelvaloro09/cpp-json.git && cd cpp-json && make test',
    docsSlug: 'cpp-json',
    links: {
      repo: 'https://github.com/angelvaloro09/cpp-json',
      docs: 'https://github.com/angelvaloro09/cpp-json/blob/main/docs/API.md',
    },
  },
  {
    slug: 'cpp-http-client',
    name: 'cpp-http-client',
    year: '2026',
    version: 'v1.0.0',
    license: 'MIT',
    category: 'libraries',
    status: 'shipped',
    kind: {
      es: 'Librería C++17 · Cliente HTTP/HTTPS',
      en: 'C++17 Library · HTTP/HTTPS Client',
    },
    summary: {
      es: 'Cliente HTTP/HTTPS en C++17 inspirado en java.net.http.HttpClient, respaldado por libcurl tras una frontera PIMPL estricta para evitar colisiones de encabezados con Windows o Raylib.',
      en: 'C++17 HTTP/HTTPS client inspired by java.net.http.HttpClient, backed by libcurl behind a strict PIMPL boundary to prevent header collisions with Windows or Raylib.',
    },
    highlights: [
      {
        es: 'Builders fluidos e inmutables (HttpClient / HttpRequest) con aislamiento total de <curl/curl.h> y <windows.h>',
        en: 'Fluent, immutable builders (HttpClient / HttpRequest) with zero <curl/curl.h> or <windows.h> header leakage',
      },
      {
        es: 'Pool thread-safe de hasta 8 handles CURL*, send_async() con std::future y descargas send_to_file() en O(1) de RAM',
        en: 'Thread-safe pool of up to 8 CURL* handles, std::future send_async(), and O(1)-RAM send_to_file() downloads',
      },
      {
        es: 'Reintentos con backoff exponencial (RetryPolicy), base_uri(), autenticación Bearer/Basic, proxy, HTTP/2 y tope max_response_bytes()',
        en: 'Exponential-backoff RetryPolicy, base_uri(), Bearer/Basic auth, proxy, HTTP/2, and max_response_bytes() guard',
      },
      {
        es: 'Suite end-to-end offline con servidor loopback local, CMake FetchContent y Makefile',
        en: 'Offline loopback end-to-end test suite, CMake FetchContent, and Makefile',
      },
    ],
    stack: ['cpp', 'cmake'],
    installSnippet: 'git clone https://github.com/angelvaloro09/cpp-http-client.git && cd cpp-http-client && make test',
    docsSlug: 'cpp-http-client',
    links: {
      repo: 'https://github.com/angelvaloro09/cpp-http-client',
      docs: 'https://github.com/angelvaloro09/cpp-http-client/blob/main/docs/API.md',
    },
  },
  fromProject('etchio-gui', {
    category: 'libraries',
    docsSlug: 'etchio-gui',
    kind: {
      es: 'Librería de sistemas · GUI en C/C++',
      en: 'Systems Library · C/C++ GUI',
    },
    highlights: [
      {
        es: 'Núcleo multihilo en C combinado con capa ergonómica en C++ y compilación con CMake',
        en: 'Multithreaded C core paired with an ergonomic C++ layer and CMake build',
      },
      {
        es: 'Renderizado con Vulkan, editor de nodos y diseñador declarativo en XML',
        en: 'Vulkan rendering backend, node editor, and declarative XML UI designer',
      },
    ],
  }),
  fromProject('upiicsnotes', {
    category: 'community',
    kind: {
      es: 'Biblioteca abierta · Libros de CS',
      en: 'Open Library · CS Textbooks',
    },
    highlights: [
      {
        es: 'Catálogo de cursos y lector de lecciones con diagramas y navegación temática',
        en: 'Course catalog and lesson reader with diagrams and per-topic navigation',
      },
      {
        es: 'Cuaderno de notas estructurado en Markdown + JSON sobre Astro y TypeScript',
        en: 'Notes notebook structured in Markdown + JSON built with Astro and TypeScript',
      },
    ],
  }),
  fromProject('upiicscode', {
    category: 'community',
    kind: {
      es: 'Plataforma educativa · Comunidad UPIICSA',
      en: 'Educational Platform · UPIICSA Community',
    },
    highlights: [
      {
        es: 'Contenido por materia en MDX con lector de lecciones abierto para estudiantes',
        en: 'Per-subject MDX content with an open lesson reader for students',
      },
      {
        es: 'Roadmap con aulas virtuales y juez automático de código',
        en: 'Roadmap featuring virtual classrooms and an automatic code judge',
      },
    ],
  }),
  fromProject('polinexu-api', {
    category: 'community',
    kind: {
      es: 'Backend · Conector estudiantil abierto',
      en: 'Backend · Open Student Connector',
    },
  }),
  fromProject('sun', {
    category: 'languages',
    kind: {
      es: 'Lenguaje de programación · En diseño',
      en: 'Programming Language · In Design',
    },
    highlights: [
      {
        es: 'Tipado estático sin null y manejo de errores como valores',
        en: 'Static typing without null and errors modeled as values',
      },
      {
        es: 'Pattern matching exhaustivo implementado sobre Rust como proyecto de compiladores',
        en: 'Exhaustive pattern matching built in Rust as a compiler engineering project',
      },
    ],
  }),
];

export const standaloneTools = communityTools.filter((tool) => !tool.projectSlug);

export function getToolByProjectSlug(slug: string): CommunityTool | undefined {
  return communityTools.find((tool) => tool.projectSlug === slug);
}
