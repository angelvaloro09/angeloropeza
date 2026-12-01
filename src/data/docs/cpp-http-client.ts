import type { LibraryDoc } from './types';

export const cppHttpClientDoc: LibraryDoc = {
  slug: 'cpp-http-client',
  name: 'cpp-http-client',
  version: 'v1.0.0',
  license: 'MIT',
  language: 'C++17',
  status: 'shipped',
  visibility: 'public',
  stack: ['cpp', 'cmake'],
  repoUrl: 'https://github.com/angelvaloro09/cpp-http-client',
  externalApiUrl: 'https://github.com/angelvaloro09/cpp-http-client/blob/main/docs/API.md',
  tagline: {
    es: 'Cliente HTTP/HTTPS en C++17 con builders fluidos inspirados en java.net.http.HttpClient y libcurl tras frontera PIMPL.',
    en: 'C++17 HTTP/HTTPS client with fluent builders inspired by java.net.http.HttpClient, backed by libcurl behind a strict PIMPL boundary.',
  },
  summary: {
    es: 'Aísla completamente <curl/curl.h>, <windows.h> y <winsock2.h> de tus cabeceras públicas para convivir sin colisiones de símbolos con Raylib, Win32 o motores gráficos. Incluye pool thread-safe de hasta 8 handles CURL*, reintentos exponenciales, async con std::future y descargas en disco en O(1) de RAM.',
    en: 'Keeps <curl/curl.h>, <windows.h>, and <winsock2.h> completely out of public headers so it compiles cleanly alongside Raylib, Win32, or graphics engines. Ships a thread-safe 8-handle CURL* pool, exponential-backoff retries, std::future async calls, and O(1)-RAM file downloads.',
  },
  requirements: [
    {
      es: 'Compilador compatible con C++17 (g++ o clang++), CMake 3.16+ o GNU Make.',
      en: 'C++17-compatible compiler (g++ or clang++), CMake 3.16+ or GNU Make.',
    },
    {
      es: 'Archivos de desarrollo de libcurl instalados en el sistema.',
      en: 'System libcurl development headers and library installed.',
    },
    {
      es: 'Las cabeceras públicas solo incluyen STL de C++17: seguras junto a <raylib.h> o <windows.h>.',
      en: 'Public headers include only C++17 STL: safe in the same translation unit as <raylib.h> or <windows.h>.',
    },
  ],
  sections: [
    {
      id: 'installation',
      title: { es: 'Instalación de libcurl e integración', en: 'Installing libcurl & integration' },
      lead: {
        es: 'Instala libcurl para tu plataforma y enlaza mediante CMake FetchContent o compilando libhttp_client.a.',
        en: 'Install libcurl for your platform, then link via CMake FetchContent or build libhttp_client.a with Make.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'cpp-http-install-tabs',
          ariaLabel: { es: 'Instalación e integración de cpp-http-client', en: 'cpp-http-client setup options' },
          tabs: [
            {
              id: 'deps',
              label: { es: 'Instalar libcurl', en: 'Install libcurl' },
              lang: 'bash',
              filename: 'System packages',
              code: `# Windows (MSYS2 UCRT64)
pacman -S mingw-w64-ucrt-x86_64-curl

# Ubuntu / Debian
sudo apt update && sudo apt install libcurl4-openssl-dev

# Fedora / RHEL
sudo dnf install libcurl-devel

# Arch Linux
sudo pacman -S curl

# macOS (Homebrew)
brew install curl`,
            },
            {
              id: 'fetchcontent',
              label: { es: 'CMake FetchContent', en: 'CMake FetchContent' },
              lang: 'cmake',
              filename: 'CMakeLists.txt',
              code: `include(FetchContent)
FetchContent_Declare(
    cpp_http_client
    GIT_REPOSITORY https://github.com/angelvaloro09/cpp-http-client.git
    GIT_TAG        v1.0.0
)
set(CPP_HTTP_CLIENT_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(CPP_HTTP_CLIENT_BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(cpp_http_client)

target_link_libraries(your_target PRIVATE cpp_http_client::http_client)`,
            },
            {
              id: 'makefile',
              label: { es: 'Make / g++ directo', en: 'Make / direct g++' },
              lang: 'bash',
              filename: 'Terminal',
              caption: {
                es: 'Enlaza -lhttp_client antes de -lcurl.',
                en: 'Link -lhttp_client before -lcurl.',
              },
              code: `git clone https://github.com/angelvaloro09/cpp-http-client.git
cd cpp-http-client
make          # genera build/libhttp_client.a
make test     # pruebas unitarias offline con servidor loopback local

# Windows (MSYS2 UCRT64)
g++ -std=c++17 main.cpp -Icpp-http-client/include -Lcpp-http-client/build -lhttp_client -lcurl -o app.exe

# Linux / macOS
g++ -std=c++17 main.cpp -Icpp-http-client/include -Lcpp-http-client/build -lhttp_client -lcurl -pthread -o app`,
            },
          ],
        },
        {
          type: 'callout',
          kind: 'tip',
          title: { es: 'Sin colisiones con Raylib o Win32', en: 'Zero header collisions with Raylib or Win32' },
          text: {
            es: 'Gracias a la frontera PIMPL estricta, <http_client/HttpClientLib.hpp> nunca arrastra <windows.h>, <winsock2.h> ni <curl/curl.h> (evitando conflictos con CloseWindow, DrawText o macros de socket).',
            en: 'Because of the strict PIMPL boundary, <http_client/HttpClientLib.hpp> never leaks <windows.h>, <winsock2.h>, or <curl/curl.h>—avoiding symbol clashes with Raylib or Win32 macros.',
          },
        },
      ],
    },
    {
      id: 'quick-start',
      title: { es: 'Inicio rápido: GET y POST', en: 'Quick start: GET & POST' },
      lead: {
        es: 'Construye un HttpClient reutilizable con timeouts y cabeceras por defecto, y envía peticiones inmutables HttpRequest.',
        en: 'Build a reusable HttpClient with timeouts and default headers, then dispatch immutable HttpRequest objects.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'cpp',
          filename: 'examples/get_and_post.cpp',
          code: `#include <chrono>
#include <iostream>
#include <http_client/HttpClientLib.hpp>

int main()
{
    try
    {
        const http::HttpClient client = http::HttpClient::builder()
            .connect_timeout(std::chrono::seconds(5))
            .request_timeout(std::chrono::seconds(15))
            .follow_redirects(http::RedirectPolicy::Normal)
            .default_header("Accept", "application/json")
            .default_header("User-Agent", "cpp-http-client-example/1.0")
            .build();

        const http::HttpRequest get_req = http::HttpRequest::builder()
            .uri("https://httpbin.org/get")
            .query_param("source", "cpp-http-client")
            .query_param("max_nodes", "20")
            .get()
            .build();

        const http::HttpResponse get_res = client.send(get_req);
        if (get_res.is_success())
        {
            std::cout << "GET " << get_res.final_uri()
                      << " -> " << get_res.status_code()
                      << " (" << get_res.elapsed().count() << " ms)\\n";
            std::cout << get_res.body() << "\\n";
        }

        const http::HttpRequest post_req = http::HttpRequest::builder()
            .uri("https://httpbin.org/post")
            .post(R"({"algorithm":"dijkstra","cost":9})", "application/json")
            .timeout(std::chrono::seconds(10))
            .build();

        const http::HttpResponse post_res = client.send(post_req);
        std::cout << "POST Status: " << post_res.status_code() << "\\n";
    }
    catch (const http::HttpException& e)
    {
        std::cerr << "HTTP request failed: " << e.what() << "\\n";
        return 1;
    }
    return 0;
}`,
        },
      ],
    },
    {
      id: 'client-request-config',
      title: { es: 'Configuración de HttpClient y HttpRequest', en: 'Configuring HttpClient & HttpRequest' },
      lead: {
        es: 'Soporta base_uri(), autenticación Bearer/Basic, HTTP/2, proxy, tope max_response_bytes(), codificación RFC 3986 en query_param() y formularios.',
        en: 'Supports base_uri(), Bearer/Basic auth, HTTP/2, proxies, max_response_bytes() memory guards, RFC 3986 query_param() encoding, and URL-encoded forms.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'cpp',
          filename: 'client_config.cpp',
          code: `http::HttpClient client = http::HttpClient::builder()
    .base_uri("https://api.example.com/v1")
    .proxy("http://proxy.corp.local:8080")
    .http_version(http::HttpVersion::Http2)          // Auto, Http1_1 o Http2
    .max_response_bytes(4 * 1024 * 1024)             // Límite de 4 MiB (0 = sin límite)
    .connect_timeout(std::chrono::seconds(5))        // Default: 10s
    .request_timeout(std::chrono::seconds(20))       // Default: 30s
    .follow_redirects(http::RedirectPolicy::Normal)  // Evita downgrade HTTPS -> HTTP
    .max_redirects(5)                                // Default: 10
    .verify_ssl(true)
    .bearer_auth("your-api-token")                   // O .basic_auth(user, pass)
    .default_header("Accept", "application/json")
    .build();

// Rutas relativas se resuelven contra base_uri()
http::HttpRequest form_req = http::HttpRequest::builder()
    .uri("/auth/token")
    .form_url_encoded({{"grant_type", "client_credentials"}, {"scope", "read"}})
    .build();`,
        },
        {
          type: 'table',
          table: {
            id: 'cpp-http-redirects',
            caption: { es: 'Políticas de redirección (RedirectPolicy)', en: 'Redirect policies (RedirectPolicy)' },
            headers: [
              { es: 'Valor', en: 'Value' },
              { es: 'Comportamiento', en: 'Behavior' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'RedirectPolicy::Never',
                  {
                    es: 'No sigue respuestas 3xx.',
                    en: 'Disables following HTTP 3xx redirects.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'RedirectPolicy::Normal',
                  {
                    es: 'Valor por defecto. Sigue hasta max_redirects y bloquea saltos de HTTPS a HTTP.',
                    en: 'Default. Follows up to max_redirects and restricts https:// origins from downgrading to http://.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'RedirectPolicy::Always',
                  {
                    es: 'Sigue redirecciones entre protocolos hasta max_redirects.',
                    en: 'Follows redirects across protocols up to max_redirects.',
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'retries',
      title: { es: 'Reintentos con backoff exponencial (RetryPolicy)', en: 'Exponential-backoff retries (RetryPolicy)' },
      lead: {
        es: 'Configura RetryPolicy en el cliente para reintentar automáticamente fallos de red transitorios, timeouts, 429 y errores 5xx.',
        en: 'Attach RetryPolicy to HttpClient::Builder to automatically retry transient network failures, timeouts, 429, and 5xx responses.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'cpp',
          filename: 'retry_policy.cpp',
          code: `http::RetryPolicy retry;
retry.max_retries = 3;
retry.initial_delay = std::chrono::milliseconds(200);
retry.backoff_multiplier = 2.0;
retry.max_delay = std::chrono::seconds(5);
retry.retry_on_connection_error = true;
retry.retry_on_timeout = true;
retry.retry_on_server_error = true;      // 500, 502, 503, 504
retry.retry_on_too_many_requests = true; // 429
retry.idempotent_methods_only = true;    // GET, HEAD, PUT, DELETE, OPTIONS

http::HttpClient resilient = http::HttpClient::builder()
    .base_uri("https://api.example.com")
    .retry_policy(retry)
    .build();`,
        },
      ],
    },
    {
      id: 'async-and-streaming',
      title: { es: 'Peticiones asíncronas y descargas en O(1) de RAM', en: 'Async requests & O(1)-RAM file streaming' },
      lead: {
        es: 'Ejecuta llamadas sin bloquear el hilo de interfaz con send_async() o descarga archivos grandes directo a disco con send_to_file().',
        en: 'Run non-blocking requests with send_async() or stream large payloads straight to disk with send_to_file().',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'cpp-http-async-tabs',
          ariaLabel: { es: 'Ejemplos asíncronos y streaming', en: 'Async and streaming examples' },
          tabs: [
            {
              id: 'async',
              label: { es: 'send_async() en bucle UI', en: 'send_async() in UI loop' },
              lang: 'cpp',
              filename: 'examples/async_request.cpp',
              caption: {
                es: 'El estado interno del cliente usa std::shared_ptr<Impl>: el future sigue siendo válido aunque client salga de ámbito.',
                en: 'Client state is reference-counted via std::shared_ptr<Impl>, so the future outlives temporary HttpClient instances safely.',
              },
              code: `#include <chrono>
#include <future>
#include <iostream>
#include <http_client/HttpClientLib.hpp>

int main()
{
    const http::HttpClient client = http::HttpClient::builder()
        .connect_timeout(std::chrono::seconds(5))
        .request_timeout(std::chrono::seconds(15))
        .default_header("Accept", "application/json")
        .build();

    const http::HttpRequest req = http::HttpRequest::builder()
        .uri("https://httpbin.org/delay/1")
        .get()
        .build();

    std::future<http::HttpResponse> pending = client.send_async(req);

    // Consulta no bloqueante ideal para un render loop (Raylib / Etchio)
    while (pending.wait_for(std::chrono::milliseconds(100)) != std::future_status::ready)
    {
        std::cout << "Waiting without blocking...\\n";
    }

    const http::HttpResponse res = pending.get(); // Re-lanza cualquier HttpException
    std::cout << "Completed with status " << res.status_code()
              << " in " << res.elapsed().count() << " ms\\n";
    return 0;
}`,
            },
            {
              id: 'file-streaming',
              label: { es: 'send_to_file() O(1) RAM', en: 'send_to_file() O(1) RAM' },
              lang: 'cpp',
              filename: 'stream_download.cpp',
              caption: {
                es: 'Escribe directo a disco en modo binario sin almacenar el cuerpo en HttpResponse::body(). También existe send_to_file_async().',
                en: 'Streams straight to disk in binary mode without buffering in HttpResponse::body(). send_to_file_async() is also available.',
              },
              code: `http::HttpResponse dl = client.send_to_file(
    http::HttpRequest::builder()
        .uri("https://example.com/datasets/graph.json")
        .get()
        .build(),
    "graph.json");

if (dl.is_success())
{
    std::cout << "Saved with status " << dl.status_code() << "\\n";
}`,
            },
          ],
        },
      ],
    },
    {
      id: 'recipe-with-cpp-json',
      title: { es: 'Receta práctica: cpp-http-client + cpp-json', en: 'Practical recipe: cpp-http-client + cpp-json' },
      lead: {
        es: 'Combina ambas librerías en un cliente REST tipado con reintentos, serialización de cuerpo POST y deserialización automática con JSON_DEFINE_TYPE.',
        en: 'Combine both libraries into a typed REST client with automatic retries, JSON request payloads, and JSON_DEFINE_TYPE response decoding.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'cpp',
          filename: 'typed_rest_client.cpp',
          code: `#include <chrono>
#include <iostream>
#include <string>
#include <vector>

#include <http_client/HttpClientLib.hpp>
#include <json/Json.hpp>
#include <json/JsonCodec.hpp>

struct IssueSummary
{
    int id;
    std::string title;
    std::string state;
};

JSON_DEFINE_TYPE(IssueSummary, id, title, state);

int main()
{
    http::RetryPolicy retry;
    retry.max_retries = 2;

    const http::HttpClient api = http::HttpClient::builder()
        .base_uri("https://api.example.com/v1")
        .connect_timeout(std::chrono::seconds(5))
        .request_timeout(std::chrono::seconds(10))
        .retry_policy(retry)
        .default_header("Accept", "application/json")
        .build();

    try
    {
        const http::HttpRequest req = http::HttpRequest::builder()
            .uri("/issues")
            .query_param("state", "open")
            .get()
            .build();

        const http::HttpResponse res = api.send(req);
        if (!res.is_success())
        {
            std::cerr << "API returned HTTP " << res.status_code() << "\\n";
            return 1;
        }

        const auto issues = json::JsonParser::parse(res.body()).as<std::vector<IssueSummary>>();
        for (const auto& issue : issues)
        {
            std::cout << "#" << issue.id << " [" << issue.state << "] " << issue.title << "\\n";
        }
    }
    catch (const http::HttpException& e)
    {
        std::cerr << "Network error: " << e.what() << "\\n";
        return 1;
    }
    catch (const json::JsonException& e)
    {
        std::cerr << "Invalid JSON payload: " << e.what() << "\\n";
        return 1;
    }
    return 0;
}`,
        },
      ],
    },
    {
      id: 'headers-and-pooling',
      title: { es: 'Cabeceras, seguridad y pool thread-safe', en: 'Headers, security & thread-safe pooling' },
      blocks: [
        {
          type: 'list',
          items: [
            {
              es: 'HttpHeaders normaliza nombres a minúsculas ASCII, preserva múltiples valores por clave (add() vs set()) y rechaza caracteres CR/LF (\\r, \\n) lanzando HttpProtocolException.',
              en: 'HttpHeaders normalizes names to ASCII lowercase, supports multi-value keys (add() vs set()), and rejects CR/LF characters (\\r, \\n) with HttpProtocolException.',
            },
            {
              es: 'Una sola instancia de HttpClient puede compartirse entre múltiples hilos: su pool sincronizado reutiliza hasta 8 handles CURL* aplicando curl_easy_reset() al devolver cada handle y manteniendo conexiones TCP/TLS keep-alive.',
              en: 'A single HttpClient instance is safe to share concurrently across threads: its mutex-guarded pool reuses up to 8 CURL* handles via curl_easy_reset() while preserving TCP/TLS keep-alive.',
            },
            {
              es: 'Tras seguir redirecciones, HttpResponse::headers() contiene únicamente las cabeceras de la respuesta HTTP final y final_uri() refleja CURLINFO_EFFECTIVE_URL.',
              en: 'When redirects are followed, HttpResponse::headers() retains only the final response headers and final_uri() reflects CURLINFO_EFFECTIVE_URL.',
            },
          ],
        },
      ],
    },
    {
      id: 'error-handling',
      title: { es: 'Excepciones y referencia de cabeceras', en: 'Exceptions & header reference' },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-http-exceptions',
            caption: { es: 'Excepciones de cpp-http-client (namespace http)', en: 'cpp-http-client exceptions (namespace http)' },
            headers: [
              { es: 'Excepción', en: 'Exception' },
              { es: 'Causas y códigos CURL mapeados', en: 'Mapped causes & CURL codes' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'InvalidUriException',
                  {
                    es: 'URI vacía, sin esquema http/https, host inválido, espacios/control o CURLE_URL_MALFORMAT.',
                    en: 'Empty URI, non-HTTP(S) scheme, invalid host, whitespace/control chars, or CURLE_URL_MALFORMAT.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'HttpTimeoutException',
                  'CURLE_OPERATION_TIMEDOUT (connect_timeout o request_timeout excedido).',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'HttpTlsException',
                  'CURLE_SSL_CONNECT_ERROR, CURLE_PEER_FAILED_VERIFICATION, CURLE_SSL_CACERT_BADFILE.',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'HttpConnectionException',
                  'CURLE_COULDNT_RESOLVE_HOST, CURLE_COULDNT_CONNECT, CURLE_SEND_ERROR, CURLE_RECV_ERROR.',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'HttpProtocolException',
                  {
                    es: 'Cabecera/timeout inválido, exceso de redirecciones, límite max_response_bytes o CURLE_WEIRD_SERVER_REPLY.',
                    en: 'Invalid header/timeout config, too many redirects, max_response_bytes exceeded, or CURLE_WEIRD_SERVER_REPLY.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'HttpException',
                  {
                    es: 'Clase base (std::runtime_error); también fallos de E/S en send_to_file().',
                    en: 'Base class (std::runtime_error); also thrown on file I/O errors in send_to_file().',
                  },
                ],
              },
            ],
          },
        },
      ],
    },
  ],
};
