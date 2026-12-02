import type { LibraryDoc } from './types';

export const cppHttpClientDoc: LibraryDoc = {
  slug: 'cpp-http-client',
  name: 'cpp-http-client',
  version: 'v1.0.0',
  license: 'MIT',
  language: 'C++17',
  status: 'shipped',
  visibility: 'public',
  stack: ['cpp', 'cmake', 'git'],
  repoUrl: 'https://github.com/angelvaloro09/cpp-http-client',
  externalApiUrl: 'https://github.com/angelvaloro09/cpp-http-client/blob/main/docs/API.md',
  projectSlug: 'cpp-http-client',
  tagline: {
    es: 'Cliente HTTP/HTTPS en C++17 con builders inmutables, pool thread-safe sobre libcurl, reintentos exponenciales y aislamiento PIMPL.',
    en: 'C++17 HTTP/HTTPS client featuring immutable builders, a thread-safe libcurl handle pool, exponential backoff retries, and strict PIMPL header isolation.',
  },
  summary: {
    es: 'Todos los símbolos viven en namespace http. Ninguna cabecera pública expone <curl/curl.h>, <windows.h> ni <winsock2.h>, evitando colisiones de macros al compilar junto a motores o UIs como Raylib. Soporta ejecución síncrona, futures asíncronos y streaming directo a archivo en memoria O(1).',
    en: 'All symbols live in namespace http. Zero public headers include <curl/curl.h>, <windows.h>, or <winsock2.h>, preventing macro collisions alongside engines or UI libraries like Raylib. Supports synchronous calls, std::future async dispatch, and O(1)-memory streaming downloads.',
  },
  requirements: [
    {
      es: 'Compilador compatible con C++17 (g++, clang++ o MSVC) y CMake >= 3.14 o GNU Make + ar.',
      en: 'C++17-compatible compiler (g++, clang++, or MSVC) plus CMake >= 3.14 or GNU Make + ar.',
    },
    {
      es: 'Cabeceras de desarrollo de libcurl instaladas en el sistema destino (enlazadas de forma privada al target http_client).',
      en: 'libcurl development headers and library installed on the target OS (linked privately to http_client).',
    },
    {
      es: 'En Linux se enlaza pthread automáticamente (Threads::Threads en CMake); en Windows las pruebas unitarias usan Winsock2 (ws2_32) internamente.',
      en: 'Linux targets link pthread automatically (Threads::Threads in CMake); on Windows, the unit-test binary links ws2_32 internally.',
    },
  ],
  sections: [
    {
      id: 'integration',
      title: {
        es: 'Instalación, compilación e aislamiento PIMPL',
        en: 'Setup, build variants & PIMPL isolation',
      },
      lead: {
        es: 'Instala libcurl para tu plataforma e integra la biblioteca estática http_client con CMake FetchContent o con GNU Make.',
        en: 'Install libcurl on your OS and integrate the static http_client target via CMake FetchContent or GNU Make.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'cpp-http-install',
          ariaLabel: {
            es: 'Opciones de compilación e integración para cpp-http-client',
            en: 'Build and integration methods for cpp-http-client',
          },
          tabs: [
            {
              id: 'deps',
              label: { es: '1. Instalar libcurl', en: '1. Install libcurl' },
              lang: 'bash',
              code: `# Windows (MSYS2 UCRT64)
pacman -S mingw-w64-ucrt-x86_64-curl

# Ubuntu / Debian
sudo apt update && sudo apt install libcurl4-openssl-dev

# Fedora / RHEL
sudo dnf install libcurl-devel

# Arch Linux / Manjaro
sudo pacman -S curl

# macOS (Homebrew)
brew install curl`,
            },
            {
              id: 'cmake',
              label: { es: '2. CMake FetchContent', en: '2. CMake FetchContent' },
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
              caption: {
                es: 'CMake resuelve CURL::libcurl y Threads::Threads transitivamente mediante el alias cpp_http_client::http_client.',
                en: 'CMake propagates CURL::libcurl and Threads::Threads automatically through the cpp_http_client::http_client alias.',
              },
            },
            {
              id: 'make',
              label: { es: '3. Make y enlazado manual', en: '3. Make & manual linking' },
              lang: 'bash',
              code: `# En la raíz de cpp-http-client:
make                              # genera build/libhttp_client.a
make test                         # ejecuta pruebas offline deterministas
RUN_LIVE_HTTP_TESTS=1 make test   # incluye pruebas HTTPS reales contra httpbin.org
make examples                     # compila get_and_post y async_request
make CXX=clang++ CURL_LIBS="-lcurl -pthread" test

# Enlace directo en Windows (MSYS2 UCRT64) — libhttp_client antes de -lcurl:
g++ -std=c++17 main.cpp -Icpp-http-client/include -Lcpp-http-client/build -lhttp_client -lcurl -o app.exe

# Enlace directo en Linux / macOS:
g++ -std=c++17 main.cpp -Icpp-http-client/include -Lcpp-http-client/build -lhttp_client -lcurl -pthread -o app`,
              caption: {
                es: 'Para bibliotecas estáticas con GNU ld, -lhttp_client debe preceder a -lcurl en la línea de enlace.',
                en: 'For static archives with GNU ld, place -lhttp_client before -lcurl on the link command.',
              },
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'cpp-http-headers',
            caption: {
              es: 'Las 7 cabeceras públicas (include/http_client/) — todas 100% libres de <curl/curl.h> y <windows.h>',
              en: 'All 7 public headers (include/http_client/) — zero <curl/curl.h> or <windows.h> leakage',
            },
            headers: [
              { es: 'Cabecera', en: 'Header' },
              { es: 'Contenido exportado', en: 'Exported symbols' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  '<http_client/HttpClientLib.hpp>',
                  {
                    es: 'Cabecera paraguas recomendada que incluye las 6 cabeceras siguientes.',
                    en: 'Recommended umbrella header including all 6 headers below.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<http_client/HttpClient.hpp>',
                  'RedirectPolicy, HttpVersion, RetryPolicy, HttpClient y HttpClient::Builder.',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<http_client/HttpRequest.hpp>',
                  'HttpRequest y HttpRequest::Builder.',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<http_client/HttpResponse.hpp>',
                  'HttpResponse (status_code, is_success, headers, body, final_uri, elapsed).',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<http_client/HttpHeaders.hpp>',
                  'HttpHeaders (mapa insensible a mayúsculas con soporte multivalor y validación CR/LF).',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<http_client/HttpMethod.hpp>',
                  'enum class HttpMethod y inline const char* to_string(HttpMethod) noexcept.',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<http_client/HttpExceptions.hpp>',
                  'HttpException y sus 5 excepciones tipadas de red, URI, timeout, TLS y protocolo.',
                ],
              },
            ],
          },
        },
        {
          type: 'callout',
          kind: 'note',
          title: {
            es: 'Por qué importa el aislamiento PIMPL estricto',
            en: 'Why strict PIMPL isolation matters',
          },
          text: {
            es: 'Bibliotecas gráficas como Raylib definen símbolos que colisionan con macros de Win32 (<windows.h>). Como HttpClient esconde CURL* detrás de std::shared_ptr<Impl>, tus archivos que incluyen Raylib o Win32 pueden incluir <http_client/HttpClientLib.hpp> en cualquier orden sin undefs manuales.',
            en: 'Graphics libraries like Raylib collide with Win32 macros from <windows.h>. Because HttpClient hides libcurl behind std::shared_ptr<Impl>, graphics and UI translation units can include <http_client/HttpClientLib.hpp> in any order without macro conflicts.',
          },
        },
      ],
    },
    {
      id: 'implementation-forms',
      title: {
        es: 'Formas de implementación',
        en: 'Implementation patterns',
      },
      lead: {
        es: 'Según tu flujo de trabajo puedes usar un cliente único con base_uri, peticiones puntuales síncronas, futuros asíncronos integrados en un bucle de frames o descargas directas a disco en streaming.',
        en: 'Depending on your architecture you can pair a shared base_uri client with synchronous requests, non-blocking async futures in a render loop, or O(1)-RAM file streaming.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-http-modes-table',
            caption: {
              es: 'Variantes principales de cliente y despacho de peticiones',
              en: 'Client construction & request dispatch variants',
            },
            headers: [
              { es: 'Modalidad', en: 'Pattern' },
              { es: 'API utilizada', en: 'API used' },
              { es: 'Cuándo elegirla', en: 'When to use' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'Cliente rápido sin configuración',
                  'HttpClient::create_default()',
                  {
                    es: 'Llamadas puntuales donde los timeouts por defecto (10s conexión / 30s petición) y RedirectPolicy::Normal son suficientes.',
                    en: 'One-off calls where default timeouts (10s connect / 30s total) and RedirectPolicy::Normal suffice.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Cliente configurado compartido',
                  'HttpClient::builder().base_uri(...).build()',
                  {
                    es: 'Servicios REST: centraliza base_uri, cabecera Bearer/Basic, versión HTTP/2, proxy, retries y reusa un pool thread-safe de hasta 8 handles CURL*.',
                    en: 'REST integrations: shares base_uri, auth defaults, HTTP/2, proxy, retries, and a thread-safe pool of up to 8 CURL* handles.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Síncrono en memoria',
                  'client.send(req)',
                  {
                    es: 'Tools CLI, workers en segundo plano o flujos secuenciales con payload JSON/texto en res.body().',
                    en: 'CLI tools, background workers, or sequential logic reading payloads directly from res.body().',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Asíncrono (std::future)',
                  'client.send_async(req)',
                  {
                    es: 'UIs o bucles de juego a 60 FPS: sondea con wait_for(0ms) en cada frame sin congelar el hilo principal.',
                    en: 'GUIs or 60 FPS render loops: poll wait_for(0ms) each frame without stalling the main thread.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Descarga streaming a disco',
                  'client.send_to_file(req, path) / send_to_file_async(...)',
                  {
                    es: 'Instaladores, datasets o binarios pesados: transmite chunks al archivo en modo binario con memoria O(1) dejando res.body() vacío.',
                    en: 'Large installers, datasets, or binary assets: streams straight to disk in binary mode using O(1) RAM with empty res.body().',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'tabs',
          id: 'cpp-http-examples',
          ariaLabel: {
            es: 'Ejemplos de las formas de implementación HTTP',
            en: 'HTTP implementation pattern examples',
          },
          tabs: [
            {
              id: 'sync-rest',
              label: { es: 'Cliente base_uri + GET/POST JSON', en: 'Shared base_uri + GET/POST JSON' },
              lang: 'cpp',
              filename: 'rest_client.cpp',
              code: `#include <chrono>
#include <iostream>
#include <http_client/HttpClientLib.hpp>
#include <json/Json.hpp>

int main()
{
    const http::HttpClient client = http::HttpClient::builder()
        .base_uri("https://api.example.com")
        .connect_timeout(std::chrono::seconds(5))
        .request_timeout(std::chrono::seconds(15))
        .http_version(http::HttpVersion::Http2)
        .retry_policy({/* max_retries = */ 2})
        .default_header("Accept", "application/json")
        .bearer_auth("mi-token")
        .build();

    // Ruta relativa resuelta contra base_uri + parámetros codificados RFC 3986
    const auto req = http::HttpRequest::builder()
        .uri("/v1/graphs")
        .query_param("max_nodes", "20")
        .query_param("filter", "dag / weighted")
        .get()
        .build();

    const http::HttpResponse res = client.send(req);
    if (res.is_success())
    {
        auto payload = json::JsonParser::parse(res.body());
        std::cout << "Status " << res.status_code()
                  << " (" << res.elapsed().count() << " ms)\\n"
                  << payload.dump(2) << "\\n";
    }
}`,
            },
            {
              id: 'async-loop',
              label: { es: 'Asíncrono en bucle no bloqueante', en: 'Non-blocking async loop' },
              lang: 'cpp',
              filename: 'examples/async_request.cpp',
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

    // Mantiene shared_ptr<Impl> vivo aunque client salga de ámbito antes
    std::future<http::HttpResponse> pending = client.send_async(req);

    while (pending.wait_for(std::chrono::milliseconds(100)) != std::future_status::ready)
    {
        std::cout << "Waiting for response without blocking...\\n";
    }

    const http::HttpResponse res = pending.get();
    std::cout << "Completed with status " << res.status_code()
              << " in " << res.elapsed().count() << " ms\\n";
}`,
            },
            {
              id: 'file-form',
              label: { es: 'Formulario URL-encoded y streaming a disco', en: 'Form submit & file download' },
              lang: 'cpp',
              filename: 'forms_and_files.cpp',
              code: `auto client = http::HttpClient::create_default();

// POST application/x-www-form-urlencoded codificado según RFC 3986
auto login_req = http::HttpRequest::builder()
    .uri("https://auth.example.com/oauth/token")
    .form_url_encoded({
        {"grant_type", "client_credentials"},
        {"scope", "read:graphs write:runs"}
    })
    .basic_auth("client_id", "secret")
    .build();

auto auth_res = client.send(login_req);

// Descarga directa a disco en O(1) RAM (res.body() queda vacío)
auto dl_req = http::HttpRequest::builder()
    .uri("https://cdn.example.com/datasets/graph-10gb.bin")
    .get()
    .build();

http::HttpResponse dl_res = client.send_to_file(dl_req, "graph-10gb.bin");
std::cout << "Final URI: " << dl_res.final_uri()
          << ", code: " << dl_res.status_code() << "\\n";`,
            },
          ],
        },
      ],
    },
    {
      id: 'http-client-api',
      title: {
        es: 'Referencia completa: HttpClient, Builder y RetryPolicy',
        en: 'Full reference: HttpClient, Builder & RetryPolicy',
      },
      lead: {
        es: 'Todos los enums, la política de reintentos RetryPolicy, los 14 métodos de configuración de HttpClient::Builder y las operaciones de despacho de HttpClient.',
        en: 'All configuration enums, RetryPolicy fields, all 14 HttpClient::Builder setters, and HttpClient dispatch methods.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-http-enums-retry',
            caption: {
              es: 'Políticas de redirección, versión HTTP y todos los campos de RetryPolicy',
              en: 'Redirect policy, HTTP version options, and all RetryPolicy fields',
            },
            headers: [
              { es: 'Símbolo / Campo', en: 'Symbol / Field' },
              { es: 'Valor por defecto', en: 'Default' },
              { es: 'Significado y comportamiento exacto', en: 'Exact behavior & meaning' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'RedirectPolicy::Never',
                  '—',
                  {
                    es: 'No sigue respuestas 3xx; devuelve el código 3xx y cabecera Location en HttpResponse.',
                    en: 'Does not follow 3xx responses; returns the 3xx response directly.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'RedirectPolicy::Normal',
                  'Por defecto',
                  {
                    es: 'Sigue redirecciones hasta max_redirects; si la URI inicial usa https://, restringe las redirecciones exclusivamente a https:// para evitar degradación a HTTP plano.',
                    en: 'Follows redirects up to max_redirects; when initial URI starts with https://, locks allowed redirect protocols to https only.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'RedirectPolicy::Always',
                  '—',
                  {
                    es: 'Permite redirecciones incluso cambiando de esquema/protocolo hasta max_redirects.',
                    en: 'Allows cross-protocol redirects up to max_redirects.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'HttpVersion::{Auto, Http1_1, Http2}',
                  'HttpVersion::Auto',
                  {
                    es: 'Negociación automática (Auto), forzar HTTP/1.1 o habilitar HTTP/2 sobre TLS (CURL_HTTP_VERSION_2TLS).',
                    en: 'Automatic negotiation (Auto), force HTTP/1.1, or enable HTTP/2 over TLS (CURL_HTTP_VERSION_2TLS).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'RetryPolicy::max_retries',
                  '0',
                  {
                    es: 'Número máximo de reintentos adicionales después del intento inicial (0 = sin reintentos).',
                    en: 'Maximum extra retry attempts after the initial try (0 = disabled).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'RetryPolicy::initial_delay / backoff_multiplier / max_delay',
                  '200ms / 2.0 / 5000ms',
                  {
                    es: 'Espera exponencial limitada por max_delay entre reintentos. Valores negativos o multiplicador < 1.0 lanzan HttpProtocolException.',
                    en: 'Exponential backoff capped at max_delay between retries. Negative delays or multiplier < 1.0 throw HttpProtocolException.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'retry_on_connection_error / retry_on_timeout',
                  'true / true',
                  {
                    es: 'Reintenta al producirse HttpConnectionException o HttpTimeoutException.',
                    en: 'Retries on HttpConnectionException or HttpTimeoutException.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'retry_on_server_error / retry_on_too_many_requests',
                  'true / true',
                  {
                    es: 'Reintenta respuestas 500, 502, 503, 504 (server error) y 429 (too many requests). Si agota max_retries retorna la última HttpResponse.',
                    en: 'Retries HTTP 500, 502, 503, 504 (server error) and 429 (too many requests). Returns final HttpResponse once retries exhaust.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'RetryPolicy::idempotent_methods_only',
                  'true',
                  {
                    es: 'Cuando es true solo reintenta métodos idempotentes: Get, Head, Put, Delete y Options (evita duplicar POST/PATCH).',
                    en: 'When true, restricts retries to idempotent methods (Get, Head, Put, Delete, Options) to avoid duplicate POST/PATCH side effects.',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'apiList',
          id: 'api-httpclient-builder',
          title: {
            es: 'HttpClient::Builder — Todos los métodos de configuración',
            en: 'HttpClient::Builder — All configuration methods',
          },
          lead: {
            es: 'Cada setter devuelve Builder& para encadenarse antes de llamar a build(). Las validaciones inválidas fallan rápido con excepción antes de realizar tráfico de red.',
            en: 'Each setter returns Builder& for fluent chaining before calling build(). Invalid settings fail fast with typed exceptions before sending any traffic.',
          },
          entries: [
            {
              signature: 'Builder& base_uri(std::string uri);',
              defaultValue: '"" (empty)',
              description: {
                es: 'Define la URI base contra la que se resolverán las rutas relativas que empiecen por "/". Elimina automáticamente "/" final si existe.',
                en: 'Sets a base URL prefixed to relative request URIs beginning with "/". Trailing slashes are normalized away.',
              },
              throws: {
                es: 'InvalidUriException si no está vacía y no es una URI http:// o https:// válida.',
                en: 'InvalidUriException if non-empty and not a valid http:// or https:// URI.',
              },
            },
            {
              signature: 'Builder& proxy(std::string proxy_url);',
              defaultValue: '""',
              description: {
                es: 'Configura el proxy HTTP/SOCKS para todas las conexiones enviadas por este cliente (CURLOPT_PROXY cuando no está vacío).',
                en: 'Sets CURLOPT_PROXY for requests dispatched by the resulting client when non-empty.',
              },
            },
            {
              signature: 'Builder& connect_timeout(std::chrono::milliseconds duration);\nBuilder& request_timeout(std::chrono::milliseconds duration);',
              defaultValue: 'connect: 10000ms | request: 30000ms',
              description: {
                es: 'connect_timeout limita la fase DNS + handshake TCP/TLS; request_timeout limita la transferencia completa (salvo que HttpRequest::Builder::timeout la sobrescriba).',
                en: 'connect_timeout bounds DNS/TCP/TLS establishment; request_timeout caps total transfer duration unless overridden per request.',
              },
              throws: {
                es: 'HttpProtocolException si duration.count() <= 0.',
                en: 'HttpProtocolException if duration.count() <= 0.',
              },
            },
            {
              signature: 'Builder& follow_redirects(RedirectPolicy policy);\nBuilder& max_redirects(long limit);',
              defaultValue: 'RedirectPolicy::Normal | limit = 10',
              description: {
                es: 'Controla si seguir códigos 3xx y cuántos saltos máximos se permiten antes de abortar por bucle de redirecciones.',
                en: 'Controls 3xx redirect following and the maximum hop limit before aborting.',
              },
              throws: {
                es: 'HttpProtocolException en max_redirects si limit < 0.',
                en: 'HttpProtocolException in max_redirects if limit < 0.',
              },
            },
            {
              signature: 'Builder& http_version(HttpVersion version);',
              defaultValue: 'HttpVersion::Auto',
              description: {
                es: 'Selecciona Auto, Http1_1 o Http2 (habilitando HTTP/2 sobre ALPN/TLS en libcurl).',
                en: 'Selects Auto, Http1_1, or Http2 (HTTP/2 over TLS ALPN).',
              },
            },
            {
              signature: 'Builder& max_response_bytes(std::size_t max_bytes);',
              defaultValue: '0 (ilimitado)',
              description: {
                es: 'Protege contra respuestas inesperadamente gigantes abortando la transferencia en el callback de escritura apenas supera max_bytes (salvo 0 = sin límite).',
                en: 'Caps response payload size by aborting transfer cleanly if downloaded bytes exceed max_bytes (0 disables the cap).',
              },
              throws: {
                es: 'HttpProtocolException durante send() si se rebasa el límite.',
                en: 'HttpProtocolException during send() when exceeded.',
              },
            },
            {
              signature: 'Builder& retry_policy(RetryPolicy policy);',
              defaultValue: 'RetryPolicy{max_retries = 0}',
              description: {
                es: 'Adjunta la estrategia de reintentos con espera exponencial para fallos transitorios y códigos 429 / 5xx.',
                en: 'Attaches an exponential-backoff retry configuration for transient transport failures, 429, and 5xx codes.',
              },
              throws: {
                es: 'HttpProtocolException si initial_delay o max_delay son negativos o backoff_multiplier < 1.0.',
                en: 'HttpProtocolException if delays are negative or backoff_multiplier < 1.0.',
              },
            },
            {
              signature: 'Builder& verify_ssl(bool enabled);\nBuilder& ca_bundle_path(std::string path);',
              defaultValue: 'verify_ssl: true | ca_bundle_path: "" (sistema)',
              description: {
                es: 'verify_ssl controla tanto verificación de certificado de par como comprobación de hostname TLS. ca_bundle_path define un archivo PEM personalizado (CURLOPT_CAINFO).',
                en: 'verify_ssl controls both peer certificate and hostname verification. ca_bundle_path sets a custom CA bundle (CURLOPT_CAINFO).',
              },
            },
            {
              signature: 'Builder& default_header(std::string name, std::string value);\nBuilder& bearer_auth(std::string_view token);\nBuilder& basic_auth(std::string_view username, std::string_view password);',
              description: {
                es: 'Inyectan cabeceras por defecto en toda petición enviada salvo que la petición defina esa misma cabecera. Aplican exactamente las mismas reglas de validación de HttpHeaders/auth.',
                en: 'Registers client-wide default headers added to every request unless overridden per request. Enforces the same header and auth validation rules.',
              },
            },
            {
              signature: 'HttpClient build() const;',
              description: {
                es: 'Materializa un HttpClient thread-safe e inmutable con un estado compartido std::shared_ptr<Impl> e inicializa libcurl globalmente una única vez de forma segura.',
                en: 'Creates an immutable, thread-safe HttpClient backed by shared pool state and performs one-time global libcurl initialization.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-httpclient-methods',
          title: {
            es: 'HttpClient — Métodos de fábrica y ejecución',
            en: 'HttpClient — Factories & execution methods',
          },
          entries: [
            {
              signature: 'static Builder HttpClient::builder();\nstatic HttpClient HttpClient::create_default();',
              badge: { es: 'Fábricas estáticas', en: 'Static factories' },
              description: {
                es: 'builder() inicia configuración personalizada; create_default() equivale a builder().build() con todos los valores seguros por defecto.',
                en: 'builder() returns a configurable Builder; create_default() builds a ready-to-use client with default timeouts and RedirectPolicy::Normal.',
              },
            },
            {
              signature: 'HttpResponse send(const HttpRequest& request) const;',
              badge: { es: 'Thread-safe · Pool 8 handles', en: 'Thread-safe · 8-handle pool' },
              description: {
                es: 'Toma prestado un manejador CURL* del pool del cliente (hasta 8 handles concurrentes reutilizados mediante curl_easy_reset()), aplica default_header, resuelve ruta relativa contra base_uri, gestiona retries y devuelve HttpResponse. Importante: un código HTTP 4xx o 5xx retorna HttpResponse normalmente sin lanzar excepción.',
                en: 'Borrows a pooled CURL* easy handle (pool cap: 8 handles per Impl with curl_easy_reset()), merges default headers, resolves relative URIs against base_uri, executes retries, and returns HttpResponse. Non-2xx status codes return HttpResponse instead of throwing.',
              },
              throws: {
                es: 'InvalidUriException, HttpConnectionException, HttpTimeoutException, HttpTlsException o HttpProtocolException.',
                en: 'InvalidUriException, HttpConnectionException, HttpTimeoutException, HttpTlsException, or HttpProtocolException.',
              },
            },
            {
              signature: 'std::future<HttpResponse> send_async(HttpRequest request) const;',
              badge: { es: 'std::launch::async', en: 'std::launch::async' },
              description: {
                es: 'Programa send() en segundo plano vía std::async(std::launch::async, ...). Captura por copia std::shared_ptr<Impl> y mueve request, por lo que el std::future sigue siendo válido incluso si el objeto HttpClient original se destruye antes.',
                en: 'Runs send() asynchronously via std::async(std::launch::async, ...), holding a reference-counted copy of Impl so the returned future stays valid even if the caller destroys the HttpClient handle.',
              },
            },
            {
              signature: 'HttpResponse send_to_file(const HttpRequest& request, const std::string& file_path) const;\nstd::future<HttpResponse> send_to_file_async(HttpRequest request, std::string file_path) const;',
              badge: { es: 'Streaming O(1) RAM', en: 'O(1)-RAM streaming' },
              description: {
                es: 'Variantes que escriben cada chunk recibido directo en file_path (modo binario) en lugar de acumular en memoria; HttpResponse::body() queda vacío pero status_code(), headers(), final_uri() y elapsed() permanecen poblados.',
                en: 'Streams incoming bytes directly into file_path in binary mode with O(1) memory usage. HttpResponse::body() stays empty while status_code(), headers(), final_uri(), and elapsed() remain populated.',
              },
              throws: {
                es: 'HttpException ante errores al abrir o escribir file_path además de las excepciones de red.',
                en: 'HttpException on file open/write I/O errors in addition to transport/protocol exceptions.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'request-method-api',
      title: {
        es: 'Referencia completa: HttpMethod, HttpRequest y Builder',
        en: 'Full reference: HttpMethod, HttpRequest & Builder',
      },
      lead: {
        es: 'HttpRequest es un objeto de valor inmutable que puedes reutilizar entre múltiples peticiones o clonar sin riesgo al enviarlo de manera concurrente.',
        en: 'HttpRequest is an immutable value object safe to reuse across threads or share between multiple requests.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-httpmethod',
          title: {
            es: 'enum class HttpMethod y to_string()',
            en: 'enum class HttpMethod & to_string()',
          },
          entries: [
            {
              signature: 'enum class HttpMethod { Get, Post, Put, Patch, Delete, Head, Options };\nconst char* to_string(HttpMethod method) noexcept;',
              description: {
                es: 'Define los 7 verbos HTTP soportados y su conversión a literal C en mayúsculas ("GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS").',
                en: 'Defines all 7 supported HTTP methods and noexcept string conversion returning uppercase method names.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-httprequest-builder',
          title: {
            es: 'HttpRequest::Builder y accesores de HttpRequest',
            en: 'HttpRequest::Builder & HttpRequest accessors',
          },
          entries: [
            {
              signature: 'Builder& uri(std::string uri);\nBuilder& query_param(std::string key, std::string value);',
              description: {
                es: 'uri() acepta URLs absolutas http:// / https:// o rutas relativas iniciando con "/" (combinadas con base_uri()). query_param() codifica clave y valor siguiendo RFC 3986 (mantiene sin escapar A-Z, a-z, 0-9, -, _, ., ~), respeta query strings previos ("?" o "&") y siempre inserta antes de cualquier "#fragment".',
                en: 'uri() accepts absolute http:// / https:// URIs or "/"-prefixed relative paths (resolved against client base_uri()). query_param() applies RFC 3986 percent-encoding cleanly before any "#fragment" while preserving existing query parameters.',
              },
            },
            {
              signature: 'Builder& method(HttpMethod method, std::string body = "");\nBuilder& get();\nBuilder& head();\nBuilder& del();',
              defaultValue: 'HttpMethod::Get',
              description: {
                es: 'Establece el verbo de forma genérica (con body opcional) o mediante los atajos expresivos sin cuerpo get(), head() y del() (DELETE).',
                en: 'Sets the HTTP verb either generically or via clean zero-body shortcuts get(), head(), and del() (DELETE).',
              },
            },
            {
              signature: 'Builder& post(std::string body, std::string content_type = "application/octet-stream");\nBuilder& put(std::string body, std::string content_type = "application/octet-stream");\nBuilder& patch(std::string body, std::string content_type = "application/octet-stream");',
              defaultValue: 'content_type = "application/octet-stream"',
              description: {
                es: 'Fija verbo + payload e inyecta automáticamente la cabecera Content-Type cuando content_type no está vacío (pasa "" si ya la configuraste manualmente).',
                en: 'Sets verb + request body and writes Content-Type whenever content_type is non-empty.',
              },
            },
            {
              signature: 'Builder& form_url_encoded(const std::vector<std::pair<std::string, std::string>>& fields);',
              description: {
                es: 'Serializa pares clave-valor aplicando codificación RFC 3986 separados por "&", asigna el método POST y fija Content-Type: application/x-www-form-urlencoded.',
                en: 'RFC 3986 percent-encodes each key/value pair into an "&"-delimited body, sets POST, and writes Content-Type: application/x-www-form-urlencoded.',
              },
            },
            {
              signature: 'Builder& header(std::string name, std::string value);\nBuilder& add_header(std::string name, std::string value);',
              description: {
                es: 'header() reemplaza cualquier valor previo bajo name; add_header() añade una entrada adicional conservando múltiples valores para el mismo nombre de cabecera.',
                en: 'header() sets or replaces header values under name; add_header() appends an additional value for multi-value headers.',
              },
              throws: {
                es: 'HttpProtocolException si nombre o valor incumplen las reglas de validación de HttpHeaders.',
                en: 'HttpProtocolException if name or value violates HttpHeaders token/CRLF validation.',
              },
            },
            {
              signature: 'Builder& bearer_auth(std::string_view token);\nBuilder& basic_auth(std::string_view username, std::string_view password);',
              description: {
                es: 'Construyen la cabecera Authorization: Bearer <token> o Authorization: Basic <base64(user:pass)> directamente sin librerías extra.',
                en: 'Sets Authorization: Bearer <token> or Base64-encoded Authorization: Basic <credentials>.',
              },
              throws: {
                es: 'HttpProtocolException si token está vacío o si username contiene ":".',
                en: 'HttpProtocolException if token is empty or if username contains ":".',
              },
            },
            {
              signature: 'Builder& timeout(std::chrono::milliseconds duration);\nHttpRequest build() const;',
              description: {
                es: 'timeout() sobrescribe el request_timeout global del cliente solo para esta petición. build() valida toda la estructura de la URI y retorna un HttpRequest inmutable.',
                en: 'timeout() overrides client request_timeout per request. build() validates URI structure and emits an immutable HttpRequest.',
              },
              throws: {
                es: 'HttpProtocolException si duration.count() <= 0; InvalidUriException en build() si falta URI, falta host, el esquema no es http/https, hay [ipv6] malformado o caracteres <= 0x20 / 0x7F.',
                en: 'HttpProtocolException if duration.count() <= 0; InvalidUriException in build() on empty URI, bad scheme, empty host, invalid [ipv6], or whitespace/control bytes.',
              },
            },
            {
              signature: 'static Builder HttpRequest::builder();\nconst std::string& uri() const noexcept;\nHttpMethod method() const noexcept;\nconst HttpHeaders& headers() const noexcept;\nconst std::string& body() const noexcept;\nconst std::optional<std::chrono::milliseconds>& timeout() const noexcept;',
              badge: { es: 'Inmutable · noexcept', en: 'Immutable · noexcept' },
              description: {
                es: 'Accesores de solo lectura del HttpRequest ya construido (la propiedad timeout() vale std::nullopt si heredará el valor configurado en HttpClient).',
                en: 'Read-only accessors on a built HttpRequest (timeout() is std::nullopt when inheriting HttpClient request_timeout).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'response-headers-api',
      title: {
        es: 'Referencia completa: HttpResponse y HttpHeaders',
        en: 'Full reference: HttpResponse & HttpHeaders',
      },
      lead: {
        es: 'Inspecciona código de estado, redirecciones finales, tiempos medidos y cabeceras normalizadas con validación estricta anti-inyección CR/LF.',
        en: 'Inspect HTTP status codes, final redirected URIs, measured latencies, and case-insensitive multi-value headers with strict CR/LF protection.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-httpresponse',
          title: {
            es: 'HttpResponse — Todos sus métodos',
            en: 'HttpResponse — Complete API',
          },
          entries: [
            {
              signature: 'HttpResponse(int status_code, HttpHeaders headers, std::string body, std::string final_uri, std::chrono::milliseconds elapsed);',
              description: {
                es: 'Constructor público (útil también para dobles o mocks en pruebas unitarias sin tocar la red).',
                en: 'Public constructor (also handy for faking HTTP responses cleanly in unit tests).',
              },
            },
            {
              signature: 'int status_code() const noexcept;\nbool is_success() const noexcept;',
              badge: { es: 'noexcept', en: 'noexcept' },
              description: {
                es: 'status_code() devuelve el código HTTP final (ej. 200, 201, 404, 503). is_success() devuelve true exclusivamente cuando status_code >= 200 && status_code <= 299.',
                en: 'status_code() returns the final HTTP status code; is_success() returns true iff 200 <= status_code <= 299.',
              },
            },
            {
              signature: 'const HttpHeaders& headers() const noexcept;\nconst std::string& body() const noexcept;',
              description: {
                es: 'headers() contiene las cabeceras de la respuesta final después de haber seguido cualquier cadena de redirecciones. body() entrega el cuerpo completo (vacío si usaste HEAD o send_to_file()).',
                en: 'headers() contains only the final response headers after redirects. body() returns the payload (empty for HEAD or send_to_file()).',
              },
            },
            {
              signature: 'const std::string& final_uri() const noexcept;\nstd::chrono::milliseconds elapsed() const noexcept;',
              description: {
                es: 'final_uri() expone CURLINFO_EFFECTIVE_URL (la URL resultante tras redirecciones 3xx, o la URI original si no hubo cambios). elapsed() mide la duración real total en milisegundos.',
                en: 'final_uri() exposes CURLINFO_EFFECTIVE_URL after following redirects; elapsed() provides the measured round-trip duration in milliseconds.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-httpheaders',
          title: {
            es: 'HttpHeaders — Contenedor multi-valor y reglas de validación',
            en: 'HttpHeaders — Multi-value container & validation rules',
          },
          lead: {
            es: 'Respaldado por std::map<std::string, std::vector<std::string>> con normalización de nombres a minúsculas ASCII.',
            en: 'Backed by std::map<std::string, std::vector<std::string>> with ASCII-lowercase key normalization.',
          },
          entries: [
            {
              signature: 'void set(std::string name, std::string value);\nvoid add(std::string name, std::string value);\nbool remove(std::string_view name);\nvoid clear() noexcept;',
              description: {
                es: 'set() sustituye todas las ocurrencias previas de name por {value}. add() agrega value al vector manteniendo entradas anteriores (ej. múltiples Set-Cookie). remove() borra la clave normalizada devolviendo true si existía.',
                en: 'set() replaces all values for name with {value}; add() appends value to preserve multiple headers; remove() deletes the key returning true if removed.',
              },
              throws: {
                es: 'HttpProtocolException en set() y add() si name está vacío o contiene chars <= 0x20, 0x7F, ":", "\\r", "\\n", o si value contiene "\\r" o "\\n".',
                en: 'HttpProtocolException in set()/add() if name is empty or contains bytes <= 0x20, 0x7F, ":", "\\r", "\\n", or if value contains "\\r" or "\\n".',
              },
            },
            {
              signature: 'bool contains(std::string_view name) const;\nstd::optional<std::string> get(std::string_view name) const;\nstd::vector<std::string> get_all(std::string_view name) const;',
              badge: { es: 'Insensible a mayúsculas', en: 'Case-insensitive' },
              description: {
                es: 'contains() y get() buscan sin importar mayúsculas ("Content-Type" == "content-type"). get() devuelve el primer valor o std::nullopt si no existe; get_all() devuelve una copia de todos los valores o vector vacío.',
                en: 'Case-insensitive lookup: get() returns the first value or std::nullopt; get_all() returns all values for that header name.',
              },
            },
            {
              signature: 'const std::map<std::string, std::vector<std::string>>& entries() const noexcept;\nbool empty() const noexcept;\nstd::size_t size() const noexcept;',
              description: {
                es: 'Exponen el mapa completo normalizado para iteración directa y consultan el número de claves distintas registradas.',
                en: 'Inspect the underlying normalized header map, emptiness, or distinct header name count.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'errors-and-security',
      title: {
        es: 'Excepciones y mapeo de errores',
        en: 'Exceptions & error mapping',
      },
      lead: {
        es: 'Cada fallo de configuración local o error de red libcurl se traduce a una jerarquía C++ limpia derivada de http::HttpException : public std::runtime_error.',
        en: 'Every local validation failure and libcurl transport error maps to a typed C++ exception deriving from http::HttpException : public std::runtime_error.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-http-exceptions',
          title: {
            es: 'Jerarquía de excepciones (<http_client/HttpExceptions.hpp>)',
            en: 'Exception hierarchy (<http_client/HttpExceptions.hpp>)',
          },
          entries: [
            {
              signature: 'class HttpException : public std::runtime_error;',
              description: {
                es: 'Clase raíz. También se lanza ante fallo de inicialización global de libcurl, imposibilidad de asignar un handle CURL*, errores de archivo en send_to_file() o CURLcode no clasificado.',
                en: 'Root base exception. Also raised on libcurl init/handle allocation failure, file I/O failures in send_to_file(), or fallback CURLcode errors.',
              },
            },
            {
              signature: 'class InvalidUriException : public HttpException;',
              description: {
                es: 'URI vacía, falta de esquema http:// o https://, host vacío, IPv6 entre corchetes malformado, caracteres de control, o CURLcode CURLE_URL_MALFORMAT / CURLE_UNSUPPORTED_PROTOCOL.',
                en: 'Empty URI, invalid scheme, missing host, malformed [ipv6] host, control bytes, CURLE_URL_MALFORMAT, or CURLE_UNSUPPORTED_PROTOCOL.',
              },
            },
            {
              signature: 'class HttpTimeoutException : public HttpException;',
              description: {
                es: 'Se lanza cuando expira connect_timeout, request_timeout o timeout() por petición (CURLE_OPERATION_TIMEDOUT).',
                en: 'Thrown when connect_timeout, request_timeout, or per-request timeout expires (CURLE_OPERATION_TIMEDOUT).',
              },
            },
            {
              signature: 'class HttpTlsException : public HttpException;',
              description: {
                es: 'Fallo de handshake TLS/SSL o verificación de certificado: CURLE_SSL_CONNECT_ERROR, CURLE_PEER_FAILED_VERIFICATION, CURLE_SSL_CERTPROBLEM, CURLE_SSL_CIPHER, CURLE_SSL_CACERT_BADFILE, CURLE_USE_SSL_FAILED.',
                en: 'TLS/SSL handshake or certificate verification errors: CURLE_SSL_CONNECT_ERROR, CURLE_PEER_FAILED_VERIFICATION, CURLE_SSL_CERTPROBLEM, CURLE_SSL_CIPHER, CURLE_SSL_CACERT_BADFILE, CURLE_USE_SSL_FAILED.',
              },
            },
            {
              signature: 'class HttpConnectionException : public HttpException;',
              description: {
                es: 'Errores de DNS, proxy o socket TCP: CURLE_COULDNT_RESOLVE_PROXY, CURLE_COULDNT_RESOLVE_HOST, CURLE_COULDNT_CONNECT, CURLE_SEND_ERROR, CURLE_RECV_ERROR, CURLE_GOT_NOTHING.',
                en: 'DNS, proxy, or TCP socket failures: CURLE_COULDNT_RESOLVE_PROXY, CURLE_COULDNT_RESOLVE_HOST, CURLE_COULDNT_CONNECT, CURLE_SEND_ERROR, CURLE_RECV_ERROR, CURLE_GOT_NOTHING.',
              },
            },
            {
              signature: 'class HttpProtocolException : public HttpException;',
              description: {
                es: 'Errores de validación local (cabeceras CR/LF, timeout <= 0, bearer vacío, basic_auth con ":", max_redirects < 0, RetryPolicy inválido, respuesta > max_response_bytes) o de protocolo libcurl (CURLE_TOO_MANY_REDIRECTS, CURLE_HTTP_RETURNED_ERROR, CURLE_WEIRD_SERVER_REPLY).',
                en: 'Local validation failures (CR/LF headers, timeout <= 0, empty bearer, ":" in basic username, negative redirects, invalid RetryPolicy, exceeding max_response_bytes) and CURL protocol errors (CURLE_TOO_MANY_REDIRECTS, CURLE_HTTP_RETURNED_ERROR, CURLE_WEIRD_SERVER_REPLY).',
              },
            },
          ],
        },
        {
          type: 'callout',
          kind: 'tip',
          title: {
            es: 'Códigos 4xx/5xx vs excepciones y descompresión automática',
            en: '4xx/5xx responses vs exceptions & automatic decompression',
          },
          text: {
            es: 'Las respuestas HTTP válidas con estado 4xx o 5xx NO lanzan excepción (se devuelven en HttpResponse tras agotar RetryPolicy si aplica). Además, libcurl solicita y descomprime automáticamente respuestas gzip y deflate cuando procede.',
            en: 'Valid HTTP 4xx and 5xx responses do NOT throw exceptions — they return normally in HttpResponse (after RetryPolicy retries if enabled). Additionally, gzip and deflate content-encodings are automatically decoded.',
          },
        },
      ],
    },
  ],
};
