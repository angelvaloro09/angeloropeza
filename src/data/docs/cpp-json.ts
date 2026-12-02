import type { LibraryDoc } from './types';

export const cppJsonDoc: LibraryDoc = {
  slug: 'cpp-json',
  name: 'cpp-json',
  version: 'v1.0.0',
  license: 'MIT',
  language: 'C++17',
  status: 'shipped',
  visibility: 'public',
  stack: ['cpp', 'cmake', 'git'],
  repoUrl: 'https://github.com/angelvaloro09/cpp-json',
  externalApiUrl: 'https://github.com/angelvaloro09/cpp-json/blob/main/docs/API.md',
  projectSlug: 'cpp-json',
  tagline: {
    es: 'Parser, modelo DOM, mapeo opt-in con JsonCodec y escritor streaming DOM-less en C++17 bajo RFC 8259 estricto.',
    en: 'C++17 JSON parser, DOM model, opt-in JsonCodec mapping, and DOM-less streaming writer compliant with strict RFC 8259.',
  },
  summary: {
    es: 'Todos los símbolos viven en namespace json. Diseñada sin dependencias externas para ahorrar tiempos de compilación, preservar orden de inserción en objetos, distinguir int64_t / uint64_t / double sin truncamiento silencioso y ofrecer tres modelos de uso según tu carga de trabajo.',
    en: 'All symbols live in namespace json. Engineered with zero third-party dependencies to cut compile times, preserve object insertion order, separate int64_t / uint64_t / double without silent truncation, and provide three usage models matching your workload.',
  },
  requirements: [
    {
      es: 'Compilador compatible con C++17 (g++, clang++ o MSVC con std::variant, std::optional, std::string_view y <charconv>).',
      en: 'C++17-compatible compiler (g++, clang++, or MSVC supporting std::variant, std::optional, std::string_view, and <charconv>).',
    },
    {
      es: 'Sistema de compilación: CMake >= 3.14 (objetivo cpp_json::json) o GNU Make + ar, o bien copiar directamente la amalgamación de 2 archivos.',
      en: 'Build system: CMake >= 3.14 (target cpp_json::json), GNU Make + ar, or the 2-file amalgamated drop-in distribution.',
    },
    {
      es: 'Python opcional solo si deseas regenerar single_include/json.hpp + json.cpp con scripts/amalgamate.py (make amalgamate).',
      en: 'Optional Python only if you want to regenerate single_include/json.hpp + json.cpp via scripts/amalgamate.py (make amalgamate).',
    },
  ],
  sections: [
    {
      id: 'integration',
      title: {
        es: 'Integración y compilación',
        en: 'Integration & build modes',
      },
      lead: {
        es: 'Puedes consumir cpp-json de tres maneras en compilación (CMake FetchContent, biblioteca estática libjson.a con Make o amalgamación de 2 archivos) y elegir entre incluir el paraguas completo o cabeceras puntuales.',
        en: 'You can consume cpp-json in three build layouts (CMake FetchContent, Make static library libjson.a, or 2-file amalgamation) and choose between the umbrella include or targeted headers.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'cpp-json-install',
          ariaLabel: {
            es: 'Métodos de integración para cpp-json',
            en: 'Integration methods for cpp-json',
          },
          tabs: [
            {
              id: 'cmake',
              label: { es: 'CMake FetchContent', en: 'CMake FetchContent' },
              lang: 'cmake',
              filename: 'CMakeLists.txt',
              code: `include(FetchContent)
FetchContent_Declare(
    cpp_json
    GIT_REPOSITORY https://github.com/angelvaloro09/cpp-json.git
    GIT_TAG        v1.0.0
)

# Desactiva tests y ejemplos cuando se integra como subproyecto
set(CPP_JSON_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(CPP_JSON_BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(cpp_json)

target_link_libraries(your_target PRIVATE cpp_json::json)`,
              caption: {
                es: 'CMake configura el alias cpp_json::json con cxx_std_17 público y compila 5 unidades .cpp una sola vez.',
                en: 'CMake exposes the cpp_json::json alias with public cxx_std_17 and compiles the 5 .cpp translation units once.',
              },
            },
            {
              id: 'amalgamation',
              label: { es: 'Amalgamación (2 archivos)', en: '2-File Amalgamation' },
              lang: 'bash',
              code: `# Copia single_include/json.hpp y single_include/json.cpp a tu proyecto.
# Define -DCPP_JSON_AMALGAMATED al compilar tu código y json.cpp.
g++ -std=c++17 main.cpp json.cpp -Ipath/to/single_include -DCPP_JSON_AMALGAMATED -O2 -o app

# Para regenerar y probar la amalgamación desde el repo:
make test-amalgamated`,
              caption: {
                es: 'Opción drop-in sin CMake ni Makefile en tu proyecto destino; compila json.cpp como TU independiente.',
                en: 'Drop-in option with no CMake or Makefile needed in your app; compile json.cpp as a separate translation unit.',
              },
            },
            {
              id: 'make',
              label: { es: 'Make (libjson.a)', en: 'Make (libjson.a)' },
              lang: 'bash',
              code: `# En la raíz de cpp-json:
make              # genera build/libjson.a
make test         # ejecuta test_json y test_conformance (RFC 8259)
make examples     # compila basic, class_mapping y streaming_writer
make bench        # ejecuta benchmarks/bench_json.cpp
make CXX=clang++ CXXFLAGS="-std=c++17 -O3" test

# Enlazado en tu aplicación:
g++ -std=c++17 main.cpp -I/ruta/cpp-json/include -L/ruta/cpp-json/build -ljson -o app`,
              caption: {
                es: 'Compila la biblioteca estática con -std=c++17 -Wall -Wextra -Wpedantic -O2 (sobreescribible vía CXX/CXXFLAGS/PYTHON).',
                en: 'Builds the static archive with -std=c++17 -Wall -Wextra -Wpedantic -O2 (overridable via CXX/CXXFLAGS/PYTHON).',
              },
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'cpp-json-headers',
            caption: {
              es: 'Mapa completo de cabeceras públicas (include/json/)',
              en: 'Complete public header map (include/json/)',
            },
            headers: [
              { es: 'Cabecera', en: 'Header' },
              { es: 'Cuándo incluirla', en: 'When to include' },
              { es: 'Símbolos principales', en: 'Primary symbols' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  '<json/Json.hpp>',
                  {
                    es: 'Uso general: DOM, parser, escritor y excepciones.',
                    en: 'General use: DOM, parser, writer, and exceptions.',
                  },
                  'JsonValue, JsonObject, JsonParser, JsonWriter, JsonEncoding, JsonExceptions',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonCodec.hpp>',
                  {
                    es: 'Opt-in cuando mapeas clases C++ o contenedores STL.',
                    en: 'Opt-in when mapping C++ structs/classes or STL containers.',
                  },
                  'to_json, from_json<T>, as<T>, try_as<T>, write_optional_field, JSON_DEFINE_TYPE*',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonValue.hpp>',
                  {
                    es: 'Cabeceras propias que solo declaran o manipulan DOM.',
                    en: 'Your own headers that only declare or manipulate DOM nodes.',
                  },
                  'JsonType, json_type_name, JsonArray, JsonValue, JsonObject',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonParser.hpp>',
                  {
                    es: 'Puntos de entrada de parsing sin arrastrar JsonWriter.',
                    en: 'Parsing entry points without pulling in JsonWriter.',
                  },
                  'JsonParseOptions, JsonParser',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonWriter.hpp>',
                  {
                    es: 'Generación streaming O(depth) sin construir árbol DOM.',
                    en: 'Streaming generation in O(depth) memory with no DOM tree.',
                  },
                  'JsonWriter, JsonSerializeOptions',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonSerializeOptions.hpp>',
                  {
                    es: 'Solo si configuras políticas de serialización en una firma.',
                    en: 'Only if you forward serialization options in an interface.',
                  },
                  'NonFinitePolicy, JsonSerializeOptions',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonEncoding.hpp>',
                  {
                    es: 'Validación UTF-8 estricta y detección/transcodificación sin parsear JSON.',
                    en: 'Strict UTF-8 validation and encoding detection/transcoding without parsing.',
                  },
                  'JsonEncoding, detect_encoding, is_valid_utf8, to_utf8, from_utf8',
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '<json/JsonExceptions.hpp>',
                  {
                    es: 'Manejadores catch granulares sin acoplarse al DOM completo.',
                    en: 'Granular catch handlers without coupling to the full DOM header.',
                  },
                  'JsonException y sus 5 derivadas especializadas',
                ],
              },
            ],
          },
        },
        {
          type: 'callout',
          kind: 'tip',
          title: {
            es: 'Mantiene JsonCodec.hpp fuera de Json.hpp a propósito',
            en: 'JsonCodec.hpp is intentionally kept out of Json.hpp',
          },
          text: {
            es: 'Separar JsonCodec.hpp evita que cada archivo .cpp que solo hace parseo/serialización pague tiempo de instanciación de plantillas para std::vector, std::map o macros de reflexión.',
            en: 'Keeping JsonCodec.hpp opt-in avoids template instantiation compile-time overhead in translation units that only use the DOM or JsonWriter.',
          },
        },
      ],
    },
    {
      id: 'implementation-modes',
      title: {
        es: 'Formas de implementación',
        en: 'Implementation approaches',
      },
      lead: {
        es: 'La biblioteca ofrece tres estilos de implementación complementarios que puedes mezclar en una misma aplicación.',
        en: 'The library supports three complementary implementation patterns that can be freely combined in one application.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-json-modes',
            caption: {
              es: 'Comparativa de modelos de implementación disponibles en cpp-json',
              en: 'Comparison of implementation models in cpp-json',
            },
            headers: [
              { es: 'Enfoque', en: 'Approach' },
              { es: 'API principal', en: 'Primary API' },
              { es: 'Memoria y ventajas', en: 'Memory & trade-offs' },
              { es: 'Cuándo usarlo', en: 'When to use' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  '1. Modelo DOM',
                  'JsonParser + JsonValue + at() / at_pointer()',
                  {
                    es: '16 bytes por JsonValue; JsonObject en std::vector contiguo que respeta el orden de inserción.',
                    en: '16 bytes per JsonValue; contiguous JsonObject preserving insertion order.',
                  },
                  {
                    es: 'Configuración, JSON heterogéneos, consultas parciales con RFC 6901 o edición in-place.',
                    en: 'Config files, heterogeneous payloads, RFC 6901 queries, or in-place edits.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '2a. DTO con macros',
                  'JSON_DEFINE_TYPE / JSON_DEFINE_TYPE_OMIT_NULLS',
                  {
                    es: 'Cero código repetitivo; soporta hasta 16 campos públicos y std::optional.',
                    en: 'Zero boilerplate; supports up to 16 public fields and std::optional.',
                  },
                  {
                    es: 'Estructuras simples (DTOs) con constructor por defecto y campos públicos.',
                    en: 'Plain DTO structs with default constructibility and public fields.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '2b. Codec manual',
                  'template <> struct JsonCodec<T>',
                  {
                    es: 'Control total de claves, validación de dominio e invariantes en el constructor.',
                    en: 'Full control over key names, domain validation, and constructor invariants.',
                  },
                  {
                    es: 'Clases encapsuladas con miembros privados o formatos heredados.',
                    en: 'Encapsulated classes with private state or non-matching field schemas.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  '3. Streaming DOM-less',
                  'JsonWriter + begin_object() / key() / value()',
                  {
                    es: 'O(depth) de memoria; escribe directo a std::ostream o std::string sin nodo intermedio.',
                    en: 'O(depth) memory; writes directly to std::ostream or std::string with no intermediate DOM.',
                  },
                  {
                    es: 'Exportar logs, matrices o reportes grandes sin duplicar estructuras en RAM.',
                    en: 'Exporting large logs, datasets, or reports without allocating a DOM tree.',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'tabs',
          id: 'cpp-json-patterns',
          ariaLabel: {
            es: 'Ejemplos de los distintos modelos de implementación',
            en: 'Examples of each implementation pattern',
          },
          tabs: [
            {
              id: 'dom',
              label: { es: '1. DOM + JSON Pointer', en: '1. DOM + JSON Pointer' },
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
        "adjacency_matrix": [[null, 2], [2, null]]
    })";

    const json::JsonValue root = json::JsonParser::parse(raw);

    // Lectura estricta por ruta RFC 6901 y con respaldo por clave
    const bool directed = root.at_pointer("/graph/directed").as_bool();
    const std::string label = root.at("graph").get_or<std::string>("label", "Untitled");

    const auto& matrix = root.at("adjacency_matrix").as_array();
    if (auto weight = matrix[0][1].try_as_int())
    {
        std::cout << "Edge (0->1) = " << *weight << ", directed=" << directed
                  << ", label=" << label << "\\n";
    }

    // Construcción declarativa sin mutación accidental
    const json::JsonValue summary = json::JsonValue::object({
        {"status", "ok"},
        {"node_count", root.at("vertices").size()},
        {"nodes", json::JsonValue::array({"A", "B"})}
    });
    std::cout << summary.dump(2) << "\\n";
}`,
            },
            {
              id: 'codec',
              label: { es: '2. Macros DTO y clase encapsulada', en: '2. DTO macros & encapsulated class' },
              lang: 'cpp',
              filename: 'examples/class_mapping.cpp',
              code: `#include <optional>
#include <string>
#include <vector>
#include <json/Json.hpp>
#include <json/JsonCodec.hpp>

// Variante A: struct DTO con campos públicos
struct VertexDto {
    int id;
    std::string name;
    std::optional<std::string> note;
};
JSON_DEFINE_TYPE_OMIT_NULLS(VertexDto, id, name, note);

// Variante B: clase encapsulada que exige invariantes en constructor
class GraphSummary {
private:
    bool directed_;
    std::vector<VertexDto> vertices_;
public:
    GraphSummary(bool directed, std::vector<VertexDto> vertices)
        : directed_(directed), vertices_(std::move(vertices)) {}
    bool directed() const noexcept { return directed_; }
    const std::vector<VertexDto>& vertices() const noexcept { return vertices_; }
};

namespace json {
template <>
struct JsonCodec<GraphSummary> {
    static GraphSummary from_json(const JsonValue& j) {
        return GraphSummary(
            j.at("directed").as<bool>(),
            j.at("vertices").as<std::vector<VertexDto>>());
    }
    static JsonValue to_json(const GraphSummary& s) {
        return JsonValue::object({
            {"directed", s.directed()},
            {"vertices", json::to_json(s.vertices())}
        });
    }
};
}`,
            },
            {
              id: 'writer',
              label: { es: '3. Streaming DOM-less', en: '3. DOM-less streaming' },
              lang: 'cpp',
              filename: 'examples/streaming_writer.cpp',
              code: `#include <iostream>
#include <json/Json.hpp>

int main()
{
    json::JsonWriter writer(std::cout, 2);

    writer.begin_object()
          .key("directed").value(false)
          .key("weighted").value(true)
          .key("vertices")
          .begin_array()
              .begin_object().key("id").value(0).key("name").value("A").end_object()
              .begin_object().key("id").value(1).key("name").value("B").end_object()
          .end_array()
          .key("extra").null_value()
          .end_object();

    writer.finish(); // valida que toda la pila esté cerrada
}`,
            },
          ],
        },
      ],
    },
    {
      id: 'types-and-value',
      title: {
        es: 'Referencia completa: JsonType, JsonObject y JsonValue',
        en: 'Full reference: JsonType, JsonObject & JsonValue',
      },
      lead: {
        es: 'Explicación método por método del modelo de valores en <json/JsonValue.hpp>, sus constructores, inspecciones de tipo, accesores estrictos/opcionales y navegación RFC 6901.',
        en: 'Method-by-method breakdown of the value model in <json/JsonValue.hpp>: constructors, type predicates, strict/optional getters, and RFC 6901 lookup.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-json-jsontype',
            caption: {
              es: 'enum class JsonType y función json_type_name(JsonType)',
              en: 'enum class JsonType and json_type_name(JsonType)',
            },
            headers: [
              { es: 'Valor enum', en: 'Enum value' },
              { es: 'Cadena de json_type_name()', en: 'json_type_name() output' },
              { es: 'Almacenamiento interno', en: 'Internal storage' },
            ],
            rows: [
              { monoFirst: true, cells: ['JsonType::Null', '"null"', 'std::nullptr_t'] },
              { monoFirst: true, cells: ['JsonType::Boolean', '"boolean"', 'bool'] },
              { monoFirst: true, cells: ['JsonType::Integer', '"integer"', 'std::int64_t'] },
              { monoFirst: true, cells: ['JsonType::UnsignedInteger', '"unsigned integer"', 'std::uint64_t'] },
              { monoFirst: true, cells: ['JsonType::Double', '"double"', 'double'] },
              { monoFirst: true, cells: ['JsonType::String', '"string"', 'detail::Box<std::string>'] },
              { monoFirst: true, cells: ['JsonType::Array', '"array"', 'detail::Box<JsonArray> (std::vector<JsonValue>)'] },
              { monoFirst: true, cells: ['JsonType::Object', '"object"', 'detail::Box<JsonObject>'] },
            ],
          },
        },
        {
          type: 'apiList',
          id: 'api-json-constructors',
          title: {
            es: 'JsonValue — Constructores y fábricas estáticas',
            en: 'JsonValue — Constructors & static factories',
          },
          lead: {
            es: 'Todos los constructores son implícitos salvo que se indique lo contrario para facilitar el armado de literales JSON en JsonValue::object({...}) y JsonValue::array({...}).',
            en: 'Implicit conversions are purposefully supported so nested JSON literals can be composed cleanly inside JsonValue::object({...}) and JsonValue::array({...}).',
          },
          entries: [
            {
              signature: 'JsonValue() noexcept;\nJsonValue(std::nullptr_t) noexcept;',
              badge: { es: 'Null', en: 'Null' },
              description: {
                es: 'Construye un valor JSON null sin asignaciones en heap.',
                en: 'Constructs a JSON null value with zero heap allocation.',
              },
            },
            {
              signature: 'JsonValue(bool value) noexcept;\nJsonValue(int value) noexcept;\nJsonValue(unsigned int value) noexcept;\nJsonValue(std::int64_t value) noexcept;\nJsonValue(std::uint64_t value) noexcept;\nJsonValue(double value) noexcept;',
              badge: { es: 'Escalares', en: 'Scalars' },
              description: {
                es: 'Almacena booleanos como bool; int se promueve a std::int64_t (JsonType::Integer); unsigned int a std::uint64_t (JsonType::UnsignedInteger); double conserva tipo Double incluso para valores exactos como 1.0.',
                en: 'Stores booleans as bool; int widens to std::int64_t (JsonType::Integer); unsigned int widens to std::uint64_t (JsonType::UnsignedInteger); double stays Double even for integral doubles like 1.0.',
              },
            },
            {
              signature: 'JsonValue(const char* value);\nJsonValue(std::string_view value);\nJsonValue(std::string value);',
              badge: { es: 'Cadenas', en: 'Strings' },
              description: {
                es: 'Construye una cadena UTF-8. La sobrecarga específica const char* evita la trampa clásica de C++ donde un literal const char* convierte implícitamente a bool(true). Si value == nullptr, produce JsonType::Null.',
                en: 'Constructs a UTF-8 string. Having a dedicated const char* constructor prevents the classic C++ pitfall where a string literal implicitly converts to bool(true). Passing nullptr creates JsonType::Null.',
              },
            },
            {
              signature: 'JsonValue(JsonArray value);\nJsonValue(JsonObject value);',
              badge: { es: 'Contenedores', en: 'Containers' },
              description: {
                es: 'Envuelve un std::vector<JsonValue> o un JsonObject moviéndolo dentro de detail::Box para mantener sizeof(JsonValue) == 16 bytes en arquitecturas de 64 bits.',
                en: 'Wraps a std::vector<JsonValue> or JsonObject inside a unique detail::Box so sizeof(JsonValue) stays 16 bytes on 64-bit targets.',
              },
            },
            {
              signature: 'static JsonValue object(std::initializer_list<std::pair<const std::string, JsonValue>> init = {});\nstatic JsonValue array(std::initializer_list<JsonValue> init = {});',
              badge: { es: 'Fábricas estáticas', en: 'Static factories' },
              description: {
                es: 'Fábricas recomendadas para objetos y arreglos vacíos o literales: object() resuelve la ambigüedad entre {} vacío de objeto vs arreglo, e inserta pares preservando orden.',
                en: 'Recommended factories for objects and arrays: object() avoids initializer-list ambiguities between empty objects and empty arrays while preserving insertion order.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-json-predicates',
          title: {
            es: 'JsonValue — Inspección y conversión estricta (is_* / as_*)',
            en: 'JsonValue — Type inspection & strict accessors (is_* / as_*)',
          },
          lead: {
            es: 'Los predicados son noexcept y nunca mutan el nodo. Los métodos as_*() garantizan seguridad numérica sin truncar flotantes a enteros ni convertir textos a números.',
            en: 'Predicates are noexcept and read-only. Strict as_*() getters enforce numeric safety without truncating floats to integers or coercing strings.',
          },
          entries: [
            {
              signature: 'JsonType type() const noexcept;\nbool is_null() const noexcept;\nbool is_bool() const noexcept;\nbool is_int() const noexcept;\nbool is_uint() const noexcept;\nbool is_double() const noexcept;\nbool is_number() const noexcept;\nbool is_string() const noexcept;\nbool is_array() const noexcept;\nbool is_object() const noexcept;',
              badge: { es: 'noexcept', en: 'noexcept' },
              description: {
                es: 'Consultan el discriminante actual de la variante. is_number() devuelve true si el nodo es Integer, UnsignedInteger o Double; is_int() e is_uint() distinguen el tipo exacto almacenado.',
                en: 'Inspect the underlying variant alternative. is_number() returns true for Integer, UnsignedInteger, or Double; is_int() and is_uint() check the exact stored variant.',
              },
            },
            {
              signature: 'bool as_bool() const;',
              description: {
                es: 'Extrae el booleano subyacente únicamente cuando el nodo es JsonType::Boolean.',
                en: 'Extracts the underlying boolean only if the node holds JsonType::Boolean.',
              },
              throws: {
                es: 'JsonTypeException si el tipo no es Boolean.',
                en: 'JsonTypeException if the node is not Boolean.',
              },
            },
            {
              signature: 'std::int64_t as_int() const;\nstd::uint64_t as_uint() const;',
              badge: { es: 'Rango seguro', en: 'Range-checked' },
              description: {
                es: 'as_int() acepta Integer o UnsignedInteger <= INT64_MAX. as_uint() acepta UnsignedInteger o Integer >= 0. Jamás truncan un JsonType::Double (por ejemplo, 3.9 no se recorta a 3).',
                en: 'as_int() accepts Integer or UnsignedInteger <= INT64_MAX. as_uint() accepts UnsignedInteger or Integer >= 0. Neither ever truncates a JsonType::Double (e.g., 3.9 is never truncated to 3).',
              },
              throws: {
                es: 'JsonTypeException si el nodo es Double, no numérico, negativo (en as_uint) o excede INT64_MAX (en as_int).',
                en: 'JsonTypeException on Double, non-numbers, negative integers (in as_uint), or integers > INT64_MAX (in as_int).',
              },
            },
            {
              signature: 'double as_double() const;\ndouble as_number() const;',
              description: {
                es: 'Devuelve el valor como double aceptando Double, Integer o UnsignedInteger (promoción numérica segura). as_number() es un alias semántico de as_double().',
                en: 'Returns a double from Double, Integer, or UnsignedInteger. as_number() is a semantic alias for as_double().',
              },
              throws: {
                es: 'JsonTypeException si is_number() es false.',
                en: 'JsonTypeException when is_number() is false.',
              },
            },
            {
              signature: 'const std::string& as_string() const;\nconst JsonArray& as_array() const;\nJsonArray& as_array();\nconst JsonObject& as_object() const;\nJsonObject& as_object();',
              description: {
                es: 'Devuelve referencia directa al almacenamiento interno (solo lectura para string; const y mutable para array y object) sin copiar el contenedor.',
                en: 'Returns a direct reference to the stored string, JsonArray, or JsonObject (const and mutable overloads for containers) without copying.',
              },
              throws: {
                es: 'JsonTypeException si el tipo no coincide.',
                en: 'JsonTypeException on type mismatch.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-json-optional',
          title: {
            es: 'JsonValue — Lectura tolerante a nulos y valores faltantes',
            en: 'JsonValue — Null-safe, optional & defaulted getters',
          },
          entries: [
            {
              signature: 'std::optional<bool> try_as_bool() const noexcept;\nstd::optional<std::int64_t> try_as_int() const noexcept;\nstd::optional<std::uint64_t> try_as_uint() const noexcept;\nstd::optional<double> try_as_double() const noexcept;\nstd::optional<std::string> try_as_string() const;',
              badge: { es: 'No lanzan', en: 'Non-throwing' },
              description: {
                es: 'Aplican exactamente las mismas reglas de rango y tipo que sus equivalentes as_*(), pero devuelven std::nullopt si el valor es null, incompatible o rebasa el rango.',
                en: 'Apply the same type and range rules as as_*(), returning std::nullopt instead of throwing when null, mismatched, or out of range.',
              },
            },
            {
              signature: 'template <typename T>\nstd::optional<T> try_get() const;',
              badge: { es: 'Plantilla restringida', en: 'Checked template' },
              description: {
                es: 'Atajo genérico que verifica en tiempo de compilación mediante static_assert que T pertenece al conjunto soportado: {bool, int, unsigned int, std::int64_t, std::uint64_t, double, std::string}. Valida límites int32 (-2147483648..2147483647) y uint32 (0..4294967295).',
                en: 'Compile-time checked generic accessor supporting {bool, int, unsigned int, std::int64_t, std::uint64_t, double, std::string}, enforcing int32/uint32 bounds and rejecting unsupported types via static_assert.',
              },
            },
            {
              signature: 'template <typename T>\nT get_or(const std::string& key, const T& default_value) const;',
              description: {
                es: 'Consulta una clave opcional dentro de un objeto. Si key no existe o su valor es null, devuelve default_value; si existe con un valor no nulo válido del conjunto soportado, lo convierte y verifica rango int32/uint32.',
                en: 'Looks up an optional object key. Returns default_value when key is absent or null; validates and converts when a non-null value is present.',
              },
              throws: {
                es: 'JsonTypeException si *this no es Object, si el campo presente no nulo tiene tipo incompatible, o si un entero desborda int/unsigned int.',
                en: 'JsonTypeException if *this is not an Object, or if a non-null field has an incompatible type or overflows 32-bit int/uint bounds.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-json-containers',
          title: {
            es: 'JsonValue — Contenedores, mutación, JSON Pointer y salida',
            en: 'JsonValue — Containers, mutation, JSON Pointer & output',
          },
          entries: [
            {
              signature: 'std::size_t size() const;\nbool empty() const;\nbool contains(const std::string& key) const;',
              description: {
                es: 'size() y empty() operan sobre Array u Object (lanzan JsonTypeException en escalares). contains(key) requiere que el receptor sea Object y jamás inserta claves nuevas.',
                en: 'size() and empty() work on Array or Object (throwing JsonTypeException on scalars). contains(key) requires an Object and never mutates it.',
              },
            },
            {
              signature: 'const JsonValue& at(const std::string& key) const;\nJsonValue& at(const std::string& key);\nconst JsonValue& at(std::size_t index) const;\nJsonValue& at(std::size_t index);\nconst JsonValue& operator[](std::size_t index) const;',
              description: {
                es: 'Acceso seguro por clave en Object o por índice en Array. operator[](index) solo existe para indexar arreglos const (lanzando fuera de rango o no-Array); no hay operator[](key) no-const para evitar inserciones accidentales.',
                en: 'Bounds-checked key lookup on Objects and index lookup on Arrays. operator[](size_t) exists only on const arrays; there is intentionally no mutating operator[](key) that silently inserts nulls.',
              },
              throws: {
                es: 'JsonTypeException, JsonKeyNotFoundException o JsonIndexOutOfRangeException.',
                en: 'JsonTypeException, JsonKeyNotFoundException, or JsonIndexOutOfRangeException.',
              },
            },
            {
              signature: 'const JsonValue& at_pointer(std::string_view pointer) const;\nJsonValue& at_pointer(std::string_view pointer);\nbool contains_pointer(std::string_view pointer) const;',
              badge: { es: 'RFC 6901', en: 'RFC 6901' },
              description: {
                es: 'Evalúa un JSON Pointer desde la raíz: "" devuelve *this; decodifica escapes ~1 -> / y ~0 -> ~; en arreglos exige índices canónicos ("0" o [1-9][0-9]* sin ceros a la izquierda).',
                en: 'Evaluates an RFC 6901 JSON Pointer: "" returns *this, unescapes ~1 -> / and ~0 -> ~, and requires canonical array indices ("0" or [1-9][0-9]*).',
              },
              throws: {
                es: 'JsonException si falta el / inicial o hay un escape ~ inválido; JsonTypeException en no-contenedores; JsonKeyNotFoundException o JsonIndexOutOfRangeException.',
                en: 'JsonException on malformed pointer syntax (~ escapes or missing leading /); JsonTypeException, JsonKeyNotFoundException, or JsonIndexOutOfRangeException on traversal failure.',
              },
            },
            {
              signature: 'void set(const std::string& key, JsonValue value);\nvoid push_back(JsonValue value);',
              description: {
                es: 'set() inserta o actualiza explícitamente key en un Object manteniendo el orden de inserción si ya existía al final o actualizando su valor en sitio. push_back() añade al final de un Array.',
                en: 'set() inserts or updates key inside an Object cleanly; push_back() appends an element to an Array.',
              },
              throws: {
                es: 'JsonTypeException si set() no se llama sobre Object o push_back() no se llama sobre Array.',
                en: 'JsonTypeException if set() is called on a non-Object or push_back() on a non-Array.',
              },
            },
            {
              signature: 'std::string dump(int indent = -1) const;\nstd::string dump(const JsonSerializeOptions& options) const;\nstd::string dump_ascii(int indent = -1) const;\nstd::string dump_encoded(JsonEncoding encoding, int indent = -1, bool include_bom = false) const;\nvoid dump_to(std::ostream& out, const JsonSerializeOptions& options = {}) const;\nvoid dump_to_file(const std::string& file_path, const JsonSerializeOptions& options = {}) const;\nstd::ostream& operator<<(std::ostream& out, const JsonValue& value);',
              description: {
                es: 'Serializa a string o flujo. dump(-1) emite JSON compacto en UTF-8; dump(2) sangra con 2 espacios. Los double finitos siempre emiten .0 o exponente (1.0 -> "1.0") para conservar JsonType::Double al volver a parsear. dump_to() transmite directo vía JsonWriter sin string completo; dump_to_file() abre en modo binario truncado.',
                en: 'Serializes to string, ostream, or file. dump(-1) emits compact UTF-8 JSON; dump(2) indents with 2 spaces. Finite Double values always emit a decimal point or exponent (1.0 -> "1.0") to preserve JsonType::Double across round-trips. dump_to() streams via JsonWriter; dump_to_file() writes in binary truncated mode.',
              },
              throws: {
                es: 'JsonFileException en dump_to_file si falla apertura o escritura; JsonException si NonFinitePolicy::Throw detecta NaN/Inf.',
                en: 'JsonFileException on dump_to_file open/write errors; JsonException when NonFinitePolicy::Throw encounters NaN/Inf.',
              },
            },
            {
              signature: 'bool operator==(const JsonValue& other) const;\nbool operator!=(const JsonValue& other) const;',
              description: {
                es: 'Comparación estructural RFC 8259: en objetos compara independencia de orden; en enteros trata Integer(n) == UnsignedInteger(u) como iguales cuando n >= 0 y tienen el mismo valor matemático.',
                en: 'Structural equality per RFC 8259: order-independent object comparison, and Integer(n) == UnsignedInteger(u) evaluate equal when n >= 0 with matching numeric values.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-jsonobject',
          title: {
            es: 'JsonObject — Todos los métodos del contenedor de objetos',
            en: 'JsonObject — Complete object container methods',
          },
          collapsible: true,
          defaultOpen: true,
          summaryLabel: {
            es: 'Ver todos los métodos de JsonObject (iteradores, búsqueda, inserción, borrado y capacidad)',
            en: 'View all JsonObject methods (iterators, lookup, insertion, erasure, and capacity)',
          },
          entries: [
            {
              signature: 'JsonObject() = default;\nJsonObject(std::initializer_list<value_type> init);',
              description: {
                es: 'Construye el contenedor contiguo sobre std::vector<std::pair<std::string, JsonValue>> conservando el orden de inserción (si init repite una clave, prevalece el comportamiento de inserción/actualización ordenada).',
                en: 'Constructs the contiguous std::vector<std::pair<std::string, JsonValue>> container preserving insertion order.',
              },
            },
            {
              signature: 'iterator begin() noexcept;\niterator end() noexcept;\nconst_iterator begin() const noexcept;\nconst_iterator end() const noexcept;\nconst_iterator cbegin() const noexcept;\nconst_iterator cend() const noexcept;',
              badge: { es: 'noexcept', en: 'noexcept' },
              description: {
                es: 'Iteradores aleatorios en orden exacto de inserción; permiten usar bucles range-based for sobre const auto& [key, val].',
                en: 'Contiguous iterators yielding entries in exact insertion order for range-based for loops.',
              },
            },
            {
              signature: 'std::size_t size() const noexcept;\nbool empty() const noexcept;\nvoid clear() noexcept;\nvoid reserve(std::size_t capacity);',
              description: {
                es: 'Consulta tamaño, vacía el vector o prealoja capacity pares para evitar reasignaciones al poblar objetos grandes.',
                en: 'Inspect entry count, clear entries, or reserve capacity to avoid reallocations when building large objects.',
              },
            },
            {
              signature: 'iterator find(std::string_view key) noexcept;\nconst_iterator find(std::string_view key) const noexcept;\nbool contains(std::string_view key) const noexcept;',
              badge: { es: 'string_view', en: 'string_view' },
              description: {
                es: 'Buscan sin reservar un std::string temporal gracias a std::string_view.',
                en: 'Zero-allocation lookup accepting std::string_view.',
              },
            },
            {
              signature: 'std::pair<iterator, bool> insert_or_assign(std::string key, JsonValue value);\nstd::pair<iterator, bool> emplace(std::string key, JsonValue value);\nstd::size_t erase(std::string_view key);',
              description: {
                es: 'insert_or_assign sobrescribe el valor si key existe y retorna bool=true si fue inserción nueva; emplace solo inserta si key no existía; erase elimina la clave (retorna 1 o 0).',
                en: 'insert_or_assign inserts or updates (bool=true when newly inserted); emplace inserts only if key is absent; erase removes key and returns 1 or 0.',
              },
            },
            {
              signature: 'JsonValue& at(std::string_view key);\nconst JsonValue& at(std::string_view key) const;\nbool operator==(const JsonObject& other) const;\nbool operator!=(const JsonObject& other) const;',
              description: {
                es: 'at() accede por std::string_view y lanza JsonKeyNotFoundException si falta. operator== compara dos JsonObject ignorando el orden de sus claves.',
                en: 'at() looks up by std::string_view and throws JsonKeyNotFoundException when missing. operator== compares objects regardless of key ordering.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'parsing-encodings',
      title: {
        es: 'Parsing y codificaciones',
        en: 'Parsing & character encodings',
      },
      lead: {
        es: 'Configura parsing RFC 8259 estricto o extensiones controladas con JsonParseOptions, y decodifica archivos o bytes en UTF-8, UTF-16, UTF-32, Latin-1 o Windows-1252.',
        en: 'Parse strictly per RFC 8259 or opt into relaxed rules via JsonParseOptions, and decode UTF-8, UTF-16, UTF-32, Latin-1, or Windows-1252 payloads cleanly.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-json-parser',
          title: {
            es: 'JsonParseOptions, JsonParser y JsonEncoding',
            en: 'JsonParseOptions, JsonParser & JsonEncoding',
          },
          entries: [
            {
              signature: 'struct JsonParseOptions {\n    std::size_t max_depth = 64;\n    bool allow_trailing_commas = false;\n    bool allow_comments = false;\n};',
              badge: { es: 'Opciones de parseo', en: 'Parse options' },
              description: {
                es: 'Por defecto exige RFC 8259 estricto (rechaza ceros iniciales en números, comas finales, comentarios y tokens sobrantes). Ajusta max_depth para proteger la pila ante JSON maliciosos profundamente anidados.',
                en: 'Strict RFC 8259 by default (rejects leading zeros, trailing commas, comments, and trailing tokens). Tune max_depth to guard against stack overflow on deeply nested inputs.',
              },
            },
            {
              signature: 'static JsonValue JsonParser::parse(std::string_view input, const JsonParseOptions& options = {});',
              description: {
                es: 'Analiza un buffer UTF-8 in-place sin copiar la cadena de entrada (elimina automáticamente un BOM UTF-8 inicial si existe). Clasifica enteros en [-2^63, 2^63-1] como Integer, [2^63, 2^64-1] como UnsignedInteger y enteros mayores o números con ".", "e" o "E" como Double.',
                en: 'Zero-copy parse of a UTF-8 view (automatically strips an initial UTF-8 BOM). Numbers in [-2^63, 2^63-1] parse as Integer, [2^63, 2^64-1] as UnsignedInteger, and larger values or numbers with ".", "e", or "E" as Double.',
              },
              throws: {
                es: 'JsonParseException con line(), column() y offset() exactos.',
                en: 'JsonParseException carrying line(), column(), and offset().',
              },
            },
            {
              signature: 'static JsonValue JsonParser::parse_bytes(\n    std::string_view raw_bytes,\n    JsonEncoding encoding = JsonEncoding::Auto,\n    const JsonParseOptions& options = {});',
              description: {
                es: 'Detecta el encoding si se pasa JsonEncoding::Auto (revisa BOM UTF-32/UTF-16/UTF-8 o aplica la heurística RFC 4627 de bytes nulos para UTF-16/UTF-32 sin BOM, asumiendo UTF-8 por defecto) o transcodifica desde el encoding indicado antes de llamar a parse().',
                en: 'Detects encoding under JsonEncoding::Auto (checking UTF-32/UTF-16/UTF-8 BOMs or RFC 4627 null-byte patterns, defaulting to UTF-8) or transcodes explicitly before parsing.',
              },
              throws: {
                es: 'JsonException si hay unidades truncadas/inválidas; JsonParseException si la sintaxis JSON falla.',
                en: 'JsonException on invalid encoding/truncated units; JsonParseException on syntax errors.',
              },
            },
            {
              signature: 'static JsonValue JsonParser::parse_file(\n    const std::string& file_path,\n    const JsonParseOptions& options = {},\n    JsonEncoding encoding = JsonEncoding::Auto);',
              description: {
                es: 'Lee el archivo completo en binario respetando encoding y opciones de análisis.',
                en: 'Reads the file in binary mode, transcoding if needed and applying parse options.',
              },
              throws: {
                es: 'JsonFileException si el archivo no existe o no puede leerse.',
                en: 'JsonFileException if the file cannot be opened or read.',
              },
            },
            {
              signature: 'JsonEncoding detect_encoding(std::string_view raw_bytes) noexcept;\nbool is_valid_utf8(std::string_view bytes) noexcept;\nstd::string to_utf8(std::string_view raw_bytes, JsonEncoding encoding = JsonEncoding::Auto);\nstd::string from_utf8(std::string_view utf8, JsonEncoding target_encoding, bool include_bom = false);',
              badge: { es: '<json/JsonEncoding.hpp>', en: '<json/JsonEncoding.hpp>' },
              description: {
                es: 'Funciones libres para manipulación directa de codificaciones. is_valid_utf8() valida estrictamente RFC 3629 (rechaza sobrelongitudes, subrogados UTF-16, codepoints > U+10FFFF y bytes de continuación huérfanos). Valores válidos de JsonEncoding: Auto, Utf8, Utf16Le, Utf16Be, Utf32Le, Utf32Be, Latin1, Windows1252.',
                en: 'Free helpers for encoding diagnostics and conversion. is_valid_utf8() performs strict RFC 3629 checks (rejecting overlong forms, UTF-16 surrogates, codepoints > U+10FFFF, and orphan continuation bytes). Supports Auto, Utf8, Utf16Le, Utf16Be, Utf32Le, Utf32Be, Latin1, and Windows1252.',
              },
              throws: {
                es: 'to_utf8() y from_utf8() lanzan JsonException ante UTF-8 inválido o codepoints no representables en Latin1 / Windows1252.',
                en: 'to_utf8() and from_utf8() throw JsonException on invalid UTF-8 or codepoints unrepresentable in Latin1 / Windows1252.',
              },
            },
          ],
        },
        {
          type: 'code',
          lang: 'cpp',
          title: {
            es: 'Ejemplo: configuración relajada (comentarios/comas) + archivos UTF-16/Latin-1',
            en: 'Example: relaxed config parsing (comments/commas) + UTF-16/Latin-1 files',
          },
          code: `json::JsonParseOptions relaxed;
relaxed.allow_comments = true;
relaxed.allow_trailing_commas = true;
relaxed.max_depth = 32;

const auto cfg = json::JsonParser::parse(R"({
    // Configuración editable por humanos
    "retries": 3,
    "endpoints": ["https://a.example", "https://b.example",],
})", relaxed);

// Lectura de archivo Windows-1252 o UTF-16 BOM y reexportación como UTF-16 LE con BOM
const auto legacy = json::JsonParser::parse_file(
    "datos_legacy.json", {}, json::JsonEncoding::Windows1252);
std::string utf16_out = legacy.dump_encoded(json::JsonEncoding::Utf16Le, 2, true);`,
        },
      ],
    },
    {
      id: 'codec-mapping',
      title: {
        es: 'Mapeo de tipos y JsonCodec',
        en: 'Type mapping & JsonCodec',
      },
      lead: {
        es: 'El sistema opt-in en <json/JsonCodec.hpp> transforma árboles JsonValue en estructuras C++ y viceversa, cubriendo tanto contenedores STL como structs DTO y clases encapsuladas.',
        en: 'The opt-in <json/JsonCodec.hpp> layer maps JsonValue trees cleanly to/from STL containers, DTO structs, and encapsulated C++ classes.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-json-builtin-codecs',
            caption: {
              es: 'Especializaciones integradas de JsonCodec<T> en <json/JsonCodec.hpp>',
              en: 'Built-in JsonCodec<T> specializations in <json/JsonCodec.hpp>',
            },
            headers: [
              { es: 'Tipo C++', en: 'C++ Type' },
              { es: 'Comportamiento from_json / as<T>()', en: 'from_json / as<T>() behavior' },
              { es: 'Comportamiento to_json()', en: 'to_json() behavior' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'JsonValue / bool / int / unsigned int / int64_t / uint64_t / double / float / std::string',
                  {
                    es: 'Valida tipo exacto y verifica límites int32 / uint32 antes de convertir (nunca trunca flotantes a int).',
                    en: 'Validates exact JSON type and int32 / uint32 bounds before converting (never truncates doubles to int).',
                  },
                  {
                    es: 'Construye el JsonValue correspondiente; float se promueve a double.',
                    en: 'Produces the matching JsonValue; float promotes to double.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'std::optional<T>',
                  {
                    es: 'Si el valor JSON es null retorna std::nullopt; en caso contrario invoca value.as<T>().',
                    en: 'Returns std::nullopt on JSON null; otherwise decodes via value.as<T>().',
                  },
                  {
                    es: 'Emite JsonValue(nullptr) si está vacío o json::to_json(*value).',
                    en: 'Emits JsonValue(nullptr) when empty or json::to_json(*value).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'std::vector<T>',
                  {
                    es: 'Requiere JsonArray y reserva memoria exacta antes de decodificar cada elemento con item.as<T>().',
                    en: 'Requires JsonArray, reserves exact capacity, and decodes elements via item.as<T>().',
                  },
                  {
                    es: 'Serializa cada elemento con json::to_json(item) en orden.',
                    en: 'Serializes elements sequentially via json::to_json(item).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'std::array<T, N>',
                  {
                    es: 'Exige exactamente N elementos; si arr.size() != N lanza JsonException.',
                    en: 'Requires exact length N; throws JsonException if arr.size() != N.',
                  },
                  {
                    es: 'Produce un JsonArray de longitud N.',
                    en: 'Produces an N-element JsonArray.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'std::map<std::string, T> / std::unordered_map<std::string, T>',
                  {
                    es: 'Exige JsonObject y mapea cada valor a T mediante entry.second.as<T>().',
                    en: 'Requires JsonObject and maps each entry via entry.second.as<T>().',
                  },
                  {
                    es: 'Convierte cada par clave-valor usando json::to_json(entry.second).',
                    en: 'Converts each pair into a JsonObject via json::to_json(entry.second).',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'apiList',
          id: 'api-json-codec',
          title: {
            es: 'Funciones, macros y helpers de JsonCodec.hpp',
            en: 'Functions, macros & helpers in JsonCodec.hpp',
          },
          entries: [
            {
              signature: 'template <typename T> JsonValue json::to_json(const T& value);\ntemplate <typename T> T json::from_json(const JsonValue& value);\ntemplate <typename T> T JsonValue::as() const;\ntemplate <typename T> std::optional<T> JsonValue::try_as() const;',
              description: {
                es: 'Despachan a JsonCodec<std::decay_t<T>>. try_as<T>() devuelve std::nullopt si el valor es null o si from_json<T>() lanza cualquier JsonException (captura errores de clave, índice y tipo).',
                en: 'Dispatches to JsonCodec<std::decay_t<T>>. try_as<T>() returns std::nullopt on JSON null or when from_json<T>() throws any JsonException.',
              },
            },
            {
              signature: 'template <typename T>\nvoid write_optional_field(\n    JsonValue& obj,\n    const std::string& key,\n    const std::optional<T>& value,\n    bool omit_if_null = true);',
              badge: { es: 'Códec manual', en: 'Manual codec helper' },
              description: {
                es: 'Utilidad para códecs escritos a mano: cuando omit_if_null == true y !value.has_value(), omite la clave en lugar de escribir "key": null en obj.',
                en: 'Helper for hand-written JsonCodec<T> specializations: skips adding key to obj when omit_if_null is true and value is std::nullopt.',
              },
            },
            {
              signature: 'JSON_DEFINE_TYPE(Type, field1, field2, ...);\nJSON_DEFINE_TYPE_OMIT_NULLS(Type, field1, field2, ...);',
              badge: { es: 'Hasta 16 campos', en: 'Up to 16 fields' },
              description: {
                es: 'Generan automáticamente template <> struct json::JsonCodec<Type>. Requieren tipo constructible por defecto (Type out{}) y campos públicos (máximo 16), terminando siempre con punto y coma (;). En lectura, los campos std::optional<T> aceptan tanto clave ausente como null -> std::nullopt; JSON_DEFINE_TYPE_OMIT_NULLS además omite del JSON los std::optional vacíos al serializar.',
                en: 'Generates json::JsonCodec<Type> automatically for default-constructible types with up to 16 public fields (requires a trailing semicolon). Missing keys and nulls decode to std::nullopt on std::optional<T> fields; JSON_DEFINE_TYPE_OMIT_NULLS also omits empty optionals when serializing.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'streaming-serialization',
      title: {
        es: 'Serialización y JsonWriter',
        en: 'Serialization & JsonWriter',
      },
      lead: {
        es: 'Controla formato, escape Unicode, orden de claves y valores no finitos mediante JsonSerializeOptions, o genera salida directa por streaming con JsonWriter en O(depth) de memoria.',
        en: 'Fine-tune formatting, Unicode escaping, key sorting, and NaN/Inf handling with JsonSerializeOptions, or stream straight to a buffer/stream with JsonWriter in O(depth) memory.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'cpp-json-serialize-options',
            caption: {
              es: 'Todos los campos de JsonSerializeOptions y enum class NonFinitePolicy',
              en: 'All JsonSerializeOptions fields and enum class NonFinitePolicy',
            },
            headers: [
              { es: 'Campo', en: 'Field' },
              { es: 'Tipo y valor por defecto', en: 'Type & default' },
              { es: 'Efecto en la salida', en: 'Effect on output' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'indent',
                  'int = -1',
                  {
                    es: '-1 emite JSON compacto en una línea; >= 0 activa sangría con ese número de caracteres por nivel.',
                    en: '-1 emits compact single-line JSON; >= 0 pretty-prints with N characters per nesting level.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'indent_char',
                  "char = ' '",
                  {
                    es: "Carácter usado para sangrar niveles (habitualmente ' ' o '\\t').",
                    en: "Character repeated for indentation (typically ' ' or '\\t').",
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'escape_non_ascii',
                  'bool = false',
                  {
                    es: 'true escapa todo codepoint > 0x7F como \\uXXXX (o pares sustitutos) para salida 100% ASCII.',
                    en: 'true escapes all codepoints > 0x7F as \\uXXXX sequences for pure-ASCII output.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'escape_solidus',
                  'bool = false',
                  {
                    es: 'true escapa "/" como "\\/" (útil al incrustar JSON dentro de etiquetas HTML <script>).',
                    en: 'true escapes "/" as "\\/" (useful when embedding JSON inside HTML <script> tags).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'sort_keys',
                  'bool = false',
                  {
                    es: 'true ordena lexicográficamente las claves de cada JsonObject en lugar de conservar el orden de inserción.',
                    en: 'true sorts JsonObject keys lexicographically instead of keeping insertion order.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'encoding',
                  'JsonEncoding = JsonEncoding::Utf8',
                  {
                    es: 'Codificación final al usar dump(options), dump_encoded() o dump_to_file().',
                    en: 'Target character encoding when serializing via dump(options), dump_encoded(), or dump_to_file().',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'include_bom',
                  'bool = false',
                  {
                    es: 'Prefija la marca de orden de bytes (BOM) para la codificación destino cuando aplica.',
                    en: 'Prepends the Byte Order Mark (BOM) for the selected encoding when applicable.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'non_finite',
                  'NonFinitePolicy = NonFinitePolicy::Throw',
                  {
                    es: 'Throw lanza JsonException ante NaN o +-Inf; NonFinitePolicy::Null los serializa como null.',
                    en: 'Throw raises JsonException on NaN or +-Inf; NonFinitePolicy::Null emits JSON null instead.',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'apiList',
          id: 'api-json-writer',
          title: {
            es: 'JsonWriter — Todos los constructores y métodos de estado',
            en: 'JsonWriter — All constructors & state-machine methods',
          },
          lead: {
            es: 'Mantiene una pila interna de estados (ContainerState) para validar en tiempo de ejecución que nunca se escriba JSON sintácticamente inválido.',
            en: 'Maintains an internal ContainerState stack to guarantee syntactically valid JSON on the fly.',
          },
          entries: [
            {
              signature: 'explicit JsonWriter(std::ostream& out, const JsonSerializeOptions& options = {});\nJsonWriter(std::ostream& out, int indent);\nexplicit JsonWriter(std::string& out, const JsonSerializeOptions& options = {});\nJsonWriter(std::string& out, int indent);',
              badge: { es: 'No copiable', en: 'Non-copyable' },
              description: {
                es: 'Enlaza la salida directa a cualquier std::ostream o std::string sin copiar el documento. Los objetos JsonWriter eliminan copia y asignación por seguridad del buffer.',
                en: 'Attaches directly to a target std::ostream or std::string buffer without intermediate document strings. Non-copyable.',
              },
            },
            {
              signature: 'JsonWriter& begin_object();\nJsonWriter& end_object();\nJsonWriter& begin_array();\nJsonWriter& end_array();\nJsonWriter& key(std::string_view name);',
              description: {
                es: 'Abren y cierran contenedores anidados y declaran nombres de campo. Retornan *this para encadenar llamadas con fluidez.',
                en: 'Open and close nested containers and emit object keys. Return *this for fluent call chaining.',
              },
              throws: {
                es: 'JsonException si se invoca key() fuera de un objeto, falta key() antes de un valor dentro de un objeto, o se cierra el contenedor incorrecto.',
                en: 'JsonException if key() is called outside an object, a value is written without key(), or end_object()/end_array() mismatches.',
              },
            },
            {
              signature: 'JsonWriter& null_value();\nJsonWriter& value(std::nullptr_t);\nJsonWriter& value(bool val);\nJsonWriter& value(int val);\nJsonWriter& value(unsigned int val);\nJsonWriter& value(std::int64_t val);\nJsonWriter& value(std::uint64_t val);\nJsonWriter& value(double val);\nJsonWriter& value(const char* val);\nJsonWriter& value(std::string_view val);\nJsonWriter& value(const std::string& val);\nJsonWriter& value(const JsonValue& val);',
              badge: { es: '12 emisores', en: '12 overloads' },
              description: {
                es: 'Escribe cualquier escalar o un subárbol DOM JsonValue existente en la posición actual del cursor. En double respeta options.non_finite y conservación de punto decimal.',
                en: 'Writes any scalar primitive or an existing JsonValue DOM subtree directly into the stream. Respects options.non_finite and decimal preservation for double.',
              },
            },
            {
              signature: 'void finish();\nbool is_complete() const noexcept;',
              description: {
                es: 'finish() exige que el valor raíz haya iniciado y toda la pila de contenedores esté vacía (lanza JsonException si falta cerrar algún array/object). is_complete() consulta dicho estado sin lanzar.',
                en: 'finish() asserts that a root value was started and all open containers are closed (throws JsonException otherwise). is_complete() queries completeness safely.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'errors-and-pitfalls',
      title: {
        es: 'Excepciones y diagnóstico',
        en: 'Exceptions & diagnostics',
      },
      lead: {
        es: 'Todas las excepciones heredan de json::JsonException : public std::runtime_error para poder capturarlas de forma granular o mediante un único catch (const json::JsonException&).',
        en: 'Every exception derives from json::JsonException : public std::runtime_error so you can catch failures cleanly at any level of granularity.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-json-exceptions',
          title: {
            es: 'Jerarquía de excepciones (<json/JsonExceptions.hpp>)',
            en: 'Exception hierarchy (<json/JsonExceptions.hpp>)',
          },
          entries: [
            {
              signature: 'class JsonException : public std::runtime_error;',
              description: {
                es: 'Clase base para errores generales (escapes Unicode inválidos, punteros RFC 6901 malformados, tamaño incorrecto en std::array<T, N>, estado inválido en JsonWriter, NaN/Inf).',
                en: 'Base class for general errors (invalid escapes, malformed RFC 6901 pointers, std::array<T, N> size mismatch, invalid JsonWriter transitions, NaN/Inf).',
              },
            },
            {
              signature: 'class JsonParseException : public JsonException {\n    std::size_t line() const noexcept;\n    std::size_t column() const noexcept;\n    std::size_t offset() const noexcept;\n};',
              description: {
                es: 'Informa ubicación precisa del fallo léxico o sintáctico con línea base 1, columna base 1 y desplazamiento de byte base 0.',
                en: 'Reports exact syntax/lexing error location with 1-based line(), 1-based column(), and 0-based byte offset().',
              },
            },
            {
              signature: 'class JsonTypeException : public JsonException {\n    const std::string& expected_type() const noexcept;\n    const std::string& actual_type() const noexcept;\n};',
              description: {
                es: 'Se lanza en as_*(), get_or<T>(), from_json<T>() o accesos de contenedor cuando el tipo o rango numérico (por ejemplo, int32, uint32, double -> int) no coincide.',
                en: 'Thrown by as_*(), get_or<T>(), from_json<T>(), and container operations on type mismatch or integer range overflow.',
              },
            },
            {
              signature: 'class JsonKeyNotFoundException : public JsonException {\n    const std::string& key() const noexcept;\n};',
              description: {
                es: 'Se lanza al usar at(key) o at_pointer(...) sobre un objeto donde no existe la clave solicitada.',
                en: 'Thrown by at(key) or at_pointer(...) when a requested object key is absent.',
              },
            },
            {
              signature: 'class JsonIndexOutOfRangeException : public JsonException {\n    std::size_t index() const noexcept;\n    std::size_t size() const noexcept;\n};',
              description: {
                es: 'Informa el índice solicitado y el tamaño real del JsonArray cuando at(index), operator[](index) o un paso numérico en at_pointer(...) sale de rango.',
                en: 'Exposes the requested index and actual array size when at(index), operator[](index), or an at_pointer(...) index goes out of bounds.',
              },
            },
            {
              signature: 'class JsonFileException : public JsonException {\n    const std::string& path() const noexcept;\n};',
              description: {
                es: 'Devuelve la ruta exacta cuando JsonParser::parse_file() o JsonValue::dump_to_file() falla al abrir, leer o escribir.',
                en: 'Carries the failing file path when JsonParser::parse_file() or JsonValue::dump_to_file() encounters an I/O error.',
              },
            },
          ],
        },
        {
          type: 'callout',
          kind: 'note',
          title: {
            es: 'Regla anti-mutación silenciosa en lecturas',
            en: 'No silent null-insertion on lookups',
          },
          text: {
            es: 'A diferencia de operadores [] no-const que insertan null silenciosamente cuando escribes mal una clave, JsonValue::at() y JsonValue::at_pointer() lanzan una excepción explícita y get_or<T>() / contains() / try_as<T>() jamás modifican el objeto inspeccionado.',
            en: 'Unlike non-const operator[] designs that insert null on a typo, JsonValue::at() and at_pointer() throw explicitly while get_or<T>(), contains(), and try_as<T>() never mutate the inspected object.',
          },
        },
      ],
    },
  ],
};
