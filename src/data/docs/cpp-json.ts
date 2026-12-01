import type { LibraryDoc } from './types';

export const cppJsonDoc: LibraryDoc = {
  slug: 'cpp-json',
  name: 'cpp-json',
  version: 'v1.0.0',
  license: 'MIT',
  language: 'C++17',
  status: 'shipped',
  visibility: 'public',
  stack: ['cpp', 'cmake'],
  repoUrl: 'https://github.com/angelvaloro09/cpp-json',
  externalApiUrl: 'https://github.com/angelvaloro09/cpp-json/blob/main/docs/API.md',
  tagline: {
    es: 'Parser, codec de clases y escritor streaming JSON en C++17 sin dependencias externas (RFC 8259).',
    en: 'Zero-dependency C++17 JSON parser, class codec, and streaming writer (RFC 8259).',
  },
  summary: {
    es: 'Diseñada para compilaciones rápidas, acceso seguro sin mutaciones accidentales y diagnósticos precisos por línea, columna y offset. Distingue enteros con signo, sin signo y punto flotante, preserva el orden de inserción y ofrece mapeo opt-in a structs/clases.',
    en: 'Built for fast compile times, safe access without accidental mutations, and exact line/column/offset diagnostics. Distinguishes signed, unsigned, and floating-point numbers, preserves insertion order, and provides opt-in struct/class mapping.',
  },
  requirements: [
    {
      es: 'Compilador compatible con C++17 (GCC, Clang o MSVC) con soporte para <charconv>.',
      en: 'C++17-compatible compiler (GCC, Clang, or MSVC) with <charconv> support.',
    },
    {
      es: 'Cero dependencias externas: usa únicamente la biblioteca estándar de C++17.',
      en: 'Zero external dependencies: relies solely on the C++17 standard library.',
    },
    {
      es: 'CMake 3.16+, GNU Make o integración directa con la amalgamación de 2 archivos (json.hpp + json.cpp).',
      en: 'CMake 3.16+, GNU Make, or direct drop-in integration via the 2-file amalgamation (json.hpp + json.cpp).',
    },
  ],
  sections: [
    {
      id: 'installation',
      title: { es: 'Instalación e integración', en: 'Installation & integration' },
      lead: {
        es: 'Elige entre CMake FetchContent, la amalgamación de dos archivos o compilar la librería estática libjson.a con Make.',
        en: 'Choose between CMake FetchContent, the two-file amalgamation, or building the static libjson.a library with Make.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'cpp-json-install-tabs',
          ariaLabel: { es: 'Métodos de integración de cpp-json', en: 'cpp-json integration methods' },
          tabs: [
            {
              id: 'fetchcontent',
              label: { es: 'CMake FetchContent', en: 'CMake FetchContent' },
              lang: 'cmake',
              filename: 'CMakeLists.txt',
              code: `include(FetchContent)
FetchContent_Declare(
    cpp_json
    GIT_REPOSITORY https://github.com/angelvaloro09/cpp-json.git
    GIT_TAG        v1.0.0
)
set(CPP_JSON_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(CPP_JSON_BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(cpp_json)

target_link_libraries(your_target PRIVATE cpp_json::json)`,
            },
            {
              id: 'amalgamation',
              label: { es: 'Amalgamación (2 archivos)', en: 'Amalgamation (2 files)' },
              lang: 'bash',
              filename: 'Terminal',
              caption: {
                es: 'Copia single_include/json.hpp y single_include/json.cpp directamente a tu proyecto y compila sin CMake.',
                en: 'Copy single_include/json.hpp and single_include/json.cpp into your project and compile without CMake.',
              },
              code: `g++ -std=c++17 main.cpp json.cpp -Ipath/to/single_include -o app`,
            },
            {
              id: 'makefile',
              label: { es: 'Makefile / libjson.a', en: 'Makefile / libjson.a' },
              lang: 'bash',
              filename: 'Terminal',
              code: `git clone https://github.com/angelvaloro09/cpp-json.git
cd cpp-json
make              # genera build/libjson.a
make test         # pruebas unitarias y de conformidad RFC 8259
make test-amalgamated

# En tu aplicación:
g++ -std=c++17 main.cpp -Icpp-json/include -Lcpp-json/build -ljson -o app`,
            },
          ],
        },
        {
          type: 'callout',
          kind: 'tip',
          title: { es: 'Tiempos de compilación', en: 'Compile-time footprint' },
          text: {
            es: 'El núcleo de parser y DOM se precompila en libjson.a o json.cpp. Incluye <json/JsonCodec.hpp> solo en los archivos donde necesites as<T>() o JSON_DEFINE_TYPE.',
            en: 'The parser and DOM core compile once inside libjson.a or json.cpp. Include <json/JsonCodec.hpp> only in translation units that use as<T>() or JSON_DEFINE_TYPE.',
          },
        },
      ],
    },
    {
      id: 'quick-start',
      title: { es: 'Inicio rápido práctico', en: 'Practical quick start' },
      lead: {
        es: 'Parsea JSON estricto según RFC 8259, navega con JSON Pointer, extrae campos opcionales sin mutar objetos y serializa el resumen.',
        en: 'Parse strict RFC 8259 JSON, navigate via JSON Pointer, read optional fields without mutating objects, and serialize output.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'cpp',
          filename: 'examples/basic.cpp',
          code: `#include <iostream>
#include <json/Json.hpp>

int main()
{
    const std::string raw = R"({
        "graph": { "directed": false, "weighted": true },
        "vertices": [
            { "id": 0, "name": "A" },
            { "id": 1, "name": "B" }
        ],
        "adjacency_matrix": [
            [null, 2],
            [2, null]
        ]
    })";

    const json::JsonValue root = json::JsonParser::parse(raw);

    const bool directed = root.at_pointer("/graph/directed").as_bool();
    const std::string label = root.at("graph").get_or<std::string>("label", "Untitled");

    std::cout << "Directed: " << std::boolalpha << directed
              << ", label: " << label << "\\n";

    const auto& matrix = root.at("adjacency_matrix").as_array();
    if (auto weight = matrix[0][1].try_as_int())
    {
        std::cout << "Edge (0 -> 1) weight: " << *weight << "\\n";
    }

    const json::JsonValue summary = json::JsonValue::object({
        {"status", "ok"},
        {"node_count", root.at("vertices").size()},
        {"nodes", json::JsonValue::array({"A", "B"})}
    });

    std::cout << summary.dump(2) << "\\n";
    return 0;
}`,
        },
      ],
    },
    {
      id: 'parsing-encodings',
      title: { es: 'Parseo y codificaciones', en: 'Parsing & character encodings' },
      lead: {
        es: 'JsonValue almacena cadenas internamente en UTF-8 validado (RFC 3629) y transcodifica UTF-16, UTF-32, Latin-1 y Windows-1252 en la frontera de E/S.',
        en: 'JsonValue stores strings internally as validated UTF-8 (RFC 3629) and transcodes UTF-16, UTF-32, Latin-1, and Windows-1252 at the I/O boundary.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'cpp',
          filename: 'parsing_and_encodings.cpp',
          code: `// 1) Parseo directo en memoria (std::string_view, elimina BOM UTF-8 si existe)
json::JsonValue from_mem = json::JsonParser::parse(R"({"active": true, "count": 42})");

// 2) Desde archivo en disco (modo binario, detecta codificación automáticamente)
json::JsonValue from_disk = json::JsonParser::parse_file("config.json");

// 3) Detección automática de UTF-8 / UTF-16 LE-BE / UTF-32 LE-BE (BOM o heurística RFC 4627)
json::JsonValue net_doc = json::JsonParser::parse_bytes(raw_network_bytes);

// 4) Decodificación explícita desde Latin-1 (ISO-8859-1) o Windows-1252
json::JsonValue legacy = json::JsonParser::parse_bytes(
    latin1_bytes,
    json::JsonEncoding::Latin1);

// 5) Exportar a UTF-16 LE con BOM o ASCII puro con escapes \\uXXXX
std::string utf16 = net_doc.dump_encoded(json::JsonEncoding::Utf16Le, -1, true);
std::string ascii = net_doc.dump_ascii(2);`,
        },
        {
          type: 'paragraph',
          text: {
            es: 'Cuando necesites aceptar archivos de configuración escritos por humanos (comentarios o comas finales), habilita JsonParseOptions de forma explícita sin perder el límite de profundidad (por defecto max_depth = 64).',
            en: 'When reading human-edited config files (comments or trailing commas), opt in via JsonParseOptions while retaining the depth guard (max_depth = 64 by default).',
          },
        },
        {
          type: 'code',
          lang: 'cpp',
          filename: 'relaxed_parse.cpp',
          code: `json::JsonParseOptions options;
options.max_depth = 32;               // Default: 64
options.allow_trailing_commas = true; // Default: false
options.allow_comments = true;        // Default: false (habilita // y /* */)

json::JsonValue doc = json::JsonParser::parse(R"({
    // Configuración local
    "items": [1, 2, 3,],
})", options);`,
        },
      ],
    },
    {
      id: 'safe-access',
      title: { es: 'Acceso seguro y JSON Pointer', en: 'Safe access & JSON Pointer' },
      lead: {
        es: 'A diferencia de operadores tipo mapa que insertan null silenciosamente al leer una clave errónea, cpp-json separa lectura estricta, opcional y mutación.',
        en: 'Unlike map-style indexing that silently inserts null on typos, cpp-json separates strict access, optional lookup, and mutation.',
      },
      blocks: [
        {
          type: 'list',
          items: [
            {
              es: 'Tipos estrictos de 16 bytes (64-bit): Null, Boolean, Integer (int64_t), UnsignedInteger (uint64_t), Double, String, Array y Object (con orden de inserción preservado).',
              en: 'Compact 16-byte value model (64-bit): Null, Boolean, Integer (int64_t), UnsignedInteger (uint64_t), Double, String, Array, and insertion-ordered Object.',
            },
            {
              es: 'as_int() acepta enteros con signo o sin signo dentro de INT64_MAX y nunca trunca un Double silenciosamente.',
              en: 'as_int() accepts signed or unsigned integers within INT64_MAX and never silently truncates a Double.',
            },
            {
              es: 'try_as_bool(), try_as_int(), try_as_uint(), try_as_double(), try_as_string() y try_get<T>() devuelven std::nullopt cuando el valor es null, desborda o no coincide en tipo.',
              en: 'try_as_bool(), try_as_int(), try_as_uint(), try_as_double(), try_as_string(), and try_get<T>() return std::nullopt on null, overflow, or type mismatch.',
            },
            {
              es: 'at_pointer("/ruta/0/clave") y contains_pointer(...) implementan RFC 6901 (usando ~1 para / y ~0 para ~).',
              en: 'at_pointer("/path/0/key") and contains_pointer(...) implement RFC 6901 (using ~1 for / and ~0 for ~).',
            },
          ],
        },
        {
          type: 'callout',
          kind: 'note',
          title: { es: 'Literales de cadena seguros', en: 'String literal safety' },
          text: {
            es: 'JsonValue(const char*) evita que los literales "hola" se conviertan implícitamente a bool en C++: JsonValue("hola") siempre construye JsonType::String.',
            en: 'JsonValue(const char*) prevents string literals like "hello" from implicitly converting to bool in C++: JsonValue("hello") always stores JsonType::String.',
          },
        },
      ],
    },
    {
      id: 'class-mapping',
      title: { es: 'Mapeo a clases y STL (JsonCodec)', en: 'Class & STL mapping (JsonCodec)' },
      lead: {
        es: 'Incluye <json/JsonCodec.hpp> para habilitar val.as<T>(), val.try_as<T>(), json::from_json<T>() y json::to_json().',
        en: 'Include <json/JsonCodec.hpp> to unlock val.as<T>(), val.try_as<T>(), json::from_json<T>(), and json::to_json().',
      },
      blocks: [
        {
          type: 'paragraph',
          text: {
            es: 'Incluye especializaciones integradas para escalares, std::optional<T>, std::vector<T>, std::array<T, N>, std::map<std::string, T> y std::unordered_map<std::string, T>. Para DTOs públicos usa JSON_DEFINE_TYPE o JSON_DEFINE_TYPE_OMIT_NULLS (hasta 16 campos); para clases encapsuladas con invariantes especializa json::JsonCodec<T>.',
            en: 'Built-in specializations cover scalars, std::optional<T>, std::vector<T>, std::array<T, N>, std::map<std::string, T>, and std::unordered_map<std::string, T>. Use JSON_DEFINE_TYPE or JSON_DEFINE_TYPE_OMIT_NULLS (up to 16 fields) for public DTOs, or specialize json::JsonCodec<T> for encapsulated classes.',
          },
        },
        {
          type: 'code',
          lang: 'cpp',
          filename: 'examples/class_mapping.cpp',
          code: `#include <optional>
#include <string>
#include <vector>
#include <json/Json.hpp>
#include <json/JsonCodec.hpp>

struct NamedResource
{
    std::string name;
    std::string url;
};

struct ItemSlot
{
    int slot;
    NamedResource item;
    std::optional<std::string> note; // Ausente o null -> std::nullopt
};

JSON_DEFINE_TYPE(NamedResource, name, url);
JSON_DEFINE_TYPE_OMIT_NULLS(ItemSlot, slot, item, note);

class Inventory
{
private:
    std::string owner_;
    std::vector<ItemSlot> items_;

public:
    Inventory(std::string owner, std::vector<ItemSlot> items)
        : owner_(std::move(owner)), items_(std::move(items)) {}

    const std::string& owner() const noexcept { return owner_; }
    const std::vector<ItemSlot>& items() const noexcept { return items_; }
};

namespace json
{
template <>
struct JsonCodec<Inventory>
{
    static Inventory from_json(const JsonValue& j)
    {
        return Inventory(
            j.at("owner").as<std::string>(),
            j.at("items").as<std::vector<ItemSlot>>());
    }

    static JsonValue to_json(const Inventory& inv)
    {
        return JsonValue::object({
            {"owner", inv.owner()},
            {"items", json::to_json(inv.items())}
        });
    }
};
} // namespace json

int main()
{
    const json::JsonValue doc = json::JsonParser::parse(R"({
        "owner": "player-1",
        "items": [{"slot": 1, "item": {"name": "potion", "url": "/items/1"}}]
    })");

    Inventory inv = doc.as<Inventory>();
    std::string exported = json::to_json(inv).dump(2);
    return exported.empty() ? 1 : 0;
}`,
        },
      ],
    },
    {
      id: 'serialization-streaming',
      title: { es: 'Serialización y streaming (JsonWriter)', en: 'Serialization & streaming (JsonWriter)' },
      lead: {
        es: 'Preserva round-trips de double (1.0 -> "1.0"), controla formato con JsonSerializeOptions y genera documentos grandes en memoria O(profundidad).',
        en: 'Preserves double round-trips (1.0 -> "1.0"), configures formatting via JsonSerializeOptions, and streams large payloads in O(depth) memory.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'cpp',
          filename: 'serialize_and_stream.cpp',
          code: `#include <iostream>
#include <json/Json.hpp>

int main()
{
    json::JsonValue payload = json::JsonValue::object({
        {"name", "graph-1"},
        {"directed", true},
        {"weights", json::JsonValue::array({1, 4, 7})}
    });
    payload.set("max_nodes", 20);
    payload.at("weights").push_back(12);

    // Opciones finas de serialización DOM
    json::JsonSerializeOptions opts;
    opts.indent = 1;
    opts.indent_char = '\\t';
    opts.sort_keys = true;
    opts.escape_solidus = true;
    opts.non_finite = json::NonFinitePolicy::Null; // NaN/Inf -> "null" (default: Throw)
    std::string custom = payload.dump(opts);
    payload.dump_to_file("output.json");

    // Escritura streaming sin construir árbol DOM (memoria O(profundidad))
    json::JsonWriter writer(std::cout, 2);
    writer.begin_object()
          .key("directed").value(false)
          .key("nodes").begin_array().value("A").value("B").end_array()
          .key("extra").null_value()
          .end_object();
    writer.finish();
    return custom.empty() ? 1 : 0;
}`,
        },
      ],
    },
    {
      id: 'error-handling',
      title: { es: 'Manejo de errores', en: 'Error handling' },
      lead: {
        es: 'Todas las excepciones heredan de json::JsonException (std::runtime_error) con contexto específico del fallo.',
        en: 'All exceptions derive from json::JsonException (std::runtime_error) with actionable diagnostic accessors.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-json-exceptions',
            caption: { es: 'Jerarquía de excepciones de cpp-json', en: 'cpp-json exception hierarchy' },
            headers: [
              { es: 'Excepción', en: 'Exception' },
              { es: 'Cuándo se lanza', en: 'When it is thrown' },
              { es: 'Métodos extra', en: 'Extra accessors' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'JsonException',
                  {
                    es: 'Clase base; también en errores de codificación, puntero JSON o NaN/Inf al serializar.',
                    en: 'Base class; also thrown on encoding, pointer syntax, or NaN/Inf serialization errors.',
                  },
                  'what()',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'JsonParseException',
                  {
                    es: 'Error de sintaxis, UTF-8 o escape inválido, límite de profundidad o datos sobrantes.',
                    en: 'Syntax error, invalid UTF-8/escape/surrogate, depth limit exceeded, or trailing data.',
                  },
                  'line(), column(), offset()',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'JsonTypeException',
                  {
                    es: 'Getter estricto, rango numérico o acceso de contenedor sobre un tipo incompatible.',
                    en: 'Strict getter, numeric range check, or container operation on an incompatible type.',
                  },
                  'expected_type(), actual_type()',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'JsonKeyNotFoundException',
                  {
                    es: 'at(key) llamado con una clave ausente en el objeto.',
                    en: 'at(key) called for a key not present in the object.',
                  },
                  'key()',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'JsonIndexOutOfRangeException',
                  {
                    es: 'at(index) u operator[](index) fuera del rango del arreglo.',
                    en: 'at(index) or operator[](index) out of array bounds.',
                  },
                  'index(), size()',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'JsonFileException',
                  {
                    es: 'Fallo al abrir, leer o escribir archivos en parse_file() / dump_to_file().',
                    en: 'Failed to open, read, or write files in parse_file() / dump_to_file().',
                  },
                  'path()',
                ],
              },
            ],
          },
        },
        {
          type: 'code',
          lang: 'cpp',
          filename: 'error_handling.cpp',
          code: `try
{
    auto doc = json::JsonParser::parse_file("data.json");
    int count = doc.at("meta").at("count").as<int>();
}
catch (const json::JsonParseException& e)
{
    std::cerr << "Syntax error at " << e.line() << ":" << e.column()
              << " (offset " << e.offset() << "): " << e.what() << "\\n";
}
catch (const json::JsonException& e)
{
    std::cerr << "JSON error: " << e.what() << "\\n";
}`,
        },
      ],
    },
    {
      id: 'headers-reference',
      title: { es: 'Referencia de cabeceras', en: 'Header reference' },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-json-headers',
            caption: { es: 'Cabeceras públicas en namespace json', en: 'Public headers in namespace json' },
            headers: [
              { es: 'Cabecera', en: 'Header' },
              { es: 'Contenido principal', en: 'Contents' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  '<json/Json.hpp>',
                  {
                    es: 'Cabecera paraguas: incluye Encoding, Exceptions, Parser, SerializeOptions, Value y Writer.',
                    en: 'Umbrella header including Encoding, Exceptions, Parser, SerializeOptions, Value, and Writer.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonValue.hpp>',
                  'JsonType, JsonArray, JsonObject, JsonValue',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonParser.hpp>',
                  'JsonParseOptions, JsonParser::parse(), parse_bytes(), parse_file()',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonWriter.hpp>',
                  'JsonWriter (streaming DOM-less sobre std::ostream& o std::string&)',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonCodec.hpp>',
                  'as<T>(), try_as<T>(), to_json(), from_json<T>(), JSON_DEFINE_TYPE, JSON_DEFINE_TYPE_OMIT_NULLS',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonSerializeOptions.hpp>',
                  'NonFinitePolicy, JsonSerializeOptions',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonEncoding.hpp>',
                  'JsonEncoding, detect_encoding(), is_valid_utf8(), to_utf8(), from_utf8()',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonExceptions.hpp>',
                  'JsonException y subclases de diagnóstico',
                ],
              },
            ],
          },
        },
      ],
    },
  ],
};
