import type { LibraryDoc } from './types';

export const etchioGuiDoc: LibraryDoc = {
  slug: 'etchio-gui',
  name: 'Etchio GUI',
  version: 'v0.2.0',
  license: 'Apache-2.0',
  language: 'C11 / C++11–17',
  status: 'building',
  visibility: 'private',
  stack: ['c', 'cpp', 'cmake'],
  projectSlug: 'etchio-gui',
  tagline: {
    es: 'Biblioteca GUI multihilo en modo retenido escrita en C11 con renderizador Vulkan, layout tipo Slate, motor XML/Hot-Reload, capa C++ RAII reactiva y 7 bindings.',
    en: 'Lightweight multithreaded retained-mode GUI library in C11 with a Vulkan renderer, Slate-like layout, XML/hot-reload engine, reactive C++ RAII layer, and 7 bindings.',
  },
  summary: {
    es: 'El núcleo expone una ABI estable en C11 con handles opacos verificados por tipo y generación (EtcId), un hilo dedicado de render y un sistema de trabajos paralelo. Sobre ese mismo núcleo puedes implementar la UI directamente en C11, en C++ moderno (<etchio.hpp> + <etchio_owned.hpp>), en XML declarativo con componentes <Widget>, o desde Python, Rust, Go, C#, Zig o LuaJIT.',
    en: 'Its core exposes a stable C11 ABI using type- and generation-tagged opaque handles (EtcId), a dedicated render thread, and a parallel job system. Over that core you can build interfaces in pure C11, modern C++ (<etchio.hpp> + <etchio_owned.hpp>), declarative XML with custom <Widget> tags, or across Python, Rust, Go, C#, Zig, and LuaJIT.',
  },
  requirements: [
    {
      es: 'Compilador C11 + CMake >= 3.16 (opcional C++11 o C++17 para usar la capa bindings/cpp/etchio.hpp y bindings/cpp/etchio_owned.hpp).',
      en: 'C11 compiler + CMake >= 3.16 (optional C++11 or C++17 when consuming bindings/cpp/etchio.hpp and bindings/cpp/etchio_owned.hpp).',
    },
    {
      es: 'En Linux requiere cabeceras X11 (libx11-dev) y libvulkan1 en ejecución; en macOS Cocoa + MoltenVK; en Windows Win32 + SDK/cabeceras Vulkan (descargadas si ETC_FETCH_VULKAN_HEADERS=ON).',
      en: 'Linux requires X11 dev headers (libx11-dev) and runtime libvulkan1; macOS uses Cocoa + MoltenVK; Windows uses Win32 + Vulkan headers (fetched automatically if ETC_FETCH_VULKAN_HEADERS=ON).',
    },
    {
      es: 'Para pruebas headless en CI sin GPU ni servidor de ventanas usa ETC_BACKEND_NULL + headless = ETC_TRUE, o ETC_BACKEND_SOFTWARE para rasterizar por CPU a RGBA8.',
      en: 'For GPU-less CI testing or headless runs, select ETC_BACKEND_NULL + headless = ETC_TRUE, or ETC_BACKEND_SOFTWARE for CPU RGBA8 rendering.',
    },
    {
      es: 'Proyecto en desarrollo activo (repositorio privado); la documentación se mantiene sincronizada con las cabeceras include/etchio/*.h y el generador tools/bindgen/bindgen.py.',
      en: 'Actively developed private repository; documentation stays synced with include/etchio/*.h and the tools/bindgen/bindgen.py generator.',
    },
  ],
  sections: [
    {
      id: 'integration',
      title: {
        es: 'Compilación, opciones CMake y enlace',
        en: 'Build system, CMake options & linking',
      },
      lead: {
        es: 'Etchio se integra como subproyecto CMake, paquete instalado find_package(etchio), módulo pkg-config relocalizable o biblioteca compartida (.dll/.so/.dylib) para FFI.',
        en: 'Consume Etchio via CMake add_subdirectory/find_package, relocatable pkg-config, prebuilt distribution scripts, or shared/static binaries.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'etchio-build',
          ariaLabel: {
            es: 'Formas de compilar y enlazar Etchio',
            en: 'Etchio build and link options',
          },
          tabs: [
            {
              id: 'cmake-sub',
              label: { es: 'CMake (proyecto consumidor)', en: 'CMake (consumer app)' },
              lang: 'cmake',
              filename: 'CMakeLists.txt',
              code: `# Opción A: desde código fuente embebido
set(ETC_BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
set(ETC_BUILD_TESTS OFF CACHE BOOL "" FORCE)
add_subdirectory(etchio)

# Opción B: paquete previamente instalado (cmake --install build --prefix install)
# find_package(etchio REQUIRED)

# Enlaza el núcleo C11 (ya incluye bindings/cpp en el directorio include instalado
# y compila etchio_web.h cuando ETC_BUILD_WEB=ON)
target_link_libraries(my_app PRIVATE etchio::etchio)`,
              caption: {
                es: 'Cuando se agrega con add_subdirectory, ETC_BUILD_EXAMPLES/TESTS/TOOLS se desactivan por defecto automáticamente.',
                en: 'When added via add_subdirectory, ETC_BUILD_EXAMPLES/TESTS/TOOLS default to OFF automatically.',
              },
            },
            {
              id: 'presets-scripts',
              label: { es: 'Presets y scripts (Win / Linux / macOS)', en: 'Presets & scripts' },
              lang: 'bash',
              code: `# CMake Presets (>= 3.21):
# msvc | msvc-shared | mingw | mingw-shared | linux | linux-shared | dev
cmake --preset linux-shared
cmake --build --preset linux-shared
ctest --preset linux-shared

# Windows: scripts incluidos en la raíz
generate-cmake.bat --open          # genera build/etchio.sln y abre VS
build.bat debug --test             # compila Debug y ejecuta ctest
dist.bat --test                    # empaqueta static+shared (MSVC + MinGW)
./dist.sh                          # empaqueta distribución en Linux

# Depuración de memoria con ASan + UBSan:
cmake -S . -B build -DETC_SANITIZE=ON -DCMAKE_BUILD_TYPE=Debug`,
            },
            {
              id: 'pkgconfig-gpp',
              label: { es: 'pkg-config y línea de comandos', en: 'pkg-config & direct CLI' },
              lang: 'bash',
              code: `# C11 directo contra biblioteca instalada (estática requiere --static)
cc main.c $(pkg-config --cflags --libs --static etchio) -o app

# C++17 con <etchio.hpp> (necesita include de bindings/cpp si no está instalado)
g++ -std=c++17 main.cpp -Ietchio/include -Ietchio/bindings/cpp -Letchio/build -letchio -o app

# Al enlazar contra etchio.dll en Windows manualmente define:
# -DETC_USE_DLL`,
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'etchio-cmake-options',
            caption: {
              es: 'Las 13 opciones de configuración en CMakeLists.txt',
              en: 'All 13 configuration options in CMakeLists.txt',
            },
            headers: [
              { es: 'Opción CMake', en: 'CMake option' },
              { es: 'Por defecto', en: 'Default' },
              { es: 'Comportamiento', en: 'Effect' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'ETC_BUILD_SHARED',
                  'OFF',
                  {
                    es: 'Genera biblioteca compartida (etchio.dll / libetchio.so / libetchio.dylib) en lugar de estática.',
                    en: 'Builds shared library instead of static archive.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_BUILD_EXAMPLES / _TESTS / _TOOLS',
                  'ON (top-level)',
                  {
                    es: 'Compila ejemplos (studio, workspace, themes, browser...), suite ctest (incluidos bindings y benchmark) y el IDE visual etchio_designer.',
                    en: 'Builds sample apps, full ctest suite (including binding lifetime tests & benchmark), and the etchio_designer IDE.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_BUILD_WEB',
                  'ON',
                  {
                    es: 'Compila etchio_web.h dentro de la propia biblioteca para incrustar Chromium/Edge vía DevTools.',
                    en: 'Builds etchio_web.h into Etchio so Chromium/Edge can be embedded via DevTools.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_BACKEND_VULKAN',
                  'ON',
                  {
                    es: 'OFF compila la biblioteca sin ningún código de GPU (ideal para servidores headless o backends propios).',
                    en: 'OFF builds without GPU code (ideal for headless CI or custom graphics backends).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_PLATFORM',
                  'auto',
                  {
                    es: 'Selecciona el sistema de ventanas: auto, win32, x11, cocoa o null (headless sin SO).',
                    en: 'Selects window system backend: auto, win32, x11, cocoa, or null (headless).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_WITH_STB_IMAGE',
                  'ON',
                  {
                    es: 'Habilita decodificación integrada de PNG, JPEG, BMP y TGA (requerido por etchio_web para capturar frames).',
                    en: 'Enables bundled PNG/JPEG/BMP/TGA decoding (required for etchio_web frame textures).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_FETCH_VULKAN_HEADERS / ETC_VULKAN_INCLUDE_DIR',
                  'ON / ""',
                  {
                    es: 'Descarga cabeceras Khronos Vulkan si no hay Vulkan SDK instalado, o apunta manualmente a vulkan/vulkan.h.',
                    en: 'Downloads Khronos Vulkan headers when no Vulkan SDK is found, or overrides include path.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_REBUILD_SHADERS',
                  'OFF',
                  {
                    es: 'Recompila shaders GLSL con glslangValidator/glslc (normalmente no hace falta: los SPIR-V están ya generados).',
                    en: 'Recompiles GLSL shaders using glslangValidator/glslc (precompiled SPIR-V is already included).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_SANITIZE / ETC_WARNINGS_AS_ERRORS / ETC_MSVC_STATIC_RUNTIME',
                  'OFF / OFF / OFF',
                  {
                    es: 'Activa AddressSanitizer + UBSan (GCC/Clang), trata warnings como errores o fuerza runtime /MT en MSVC.',
                    en: 'Enables ASan + UBSan (GCC/Clang), promotes warnings to errors, or links MSVC /MT statically.',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'callout',
          kind: 'note',
          title: {
            es: 'Cabecera paraguas <Etchio.h> vs inclusión granular',
            en: 'Single umbrella <Etchio.h> vs granular headers',
          },
          text: {
            es: '#include <Etchio.h> reúne los 21 módulos públicos de include/etchio/*.h (core, window, style, resources, widget, layout, controls, text_editor, shell, tools, dialogs, viewport, draw, shader, xml, locale, accessibility, vulkan, backend, context, host). Para UI web incluye también <etchio_web.h>.',
            en: '#include <Etchio.h> bundles all 21 public headers under include/etchio/ (from etchio_core.h through etchio_host.h). Add <etchio_web.h> when driving embedded web views.',
          },
        },
      ],
    },
    {
      id: 'implementation-paradigms',
      title: {
        es: 'Cuatro formas de implementar UI',
        en: 'Four UI implementation styles',
      },
      lead: {
        es: 'Un mismo proyecto puede combinar código imperativo C11, wrappers C++ RAII con propiedades reactivas, árboles XML con componentes propios y lógica en otros lenguajes.',
        en: 'Within the same codebase you can combine C11 imperative code, RAII reactive C++ wrappers, hot-reloaded XML components, and host/FFI embeddings.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'etchio-paradigms',
          ariaLabel: {
            es: 'Cuatro formas de implementar interfaces con Etchio',
            en: 'Four implementation styles for Etchio',
          },
          tabs: [
            {
              id: 'c11',
              label: { es: '1. C11 Imperativo + Bucle propio', en: '1. Pure C11 + App loop' },
              lang: 'c',
              filename: 'main.c',
              code: `#include <Etchio.h>

static void on_greet(EtcId btn, void* user_data) {
    (void)btn;
    Etc_label_set_text(*(EtcId*)user_data, "Hola desde C11");
}

int main(void) {
    EtcInitDesc cfg = {0};
    cfg.backend = ETC_BACKEND_VULKAN;
    cfg.app_name = "Etchio Tool";
    if (!Etc_init_ex(&cfg)) return 1;

    EtcId win = Etc_window_create("Demo C11", 420, 220, ETC_WINDOW_DEFAULT);
    EtcId vbox = Etc_widget_create(ETC_WIDGET_VBOX);
    Etc_panel_set_spacing(vbox, 10.0f);
    Etc_slot_set_padding(vbox, 16, 16, 16, 16);

    EtcId label = Etc_label_create("Listo");
    EtcId btn = Etc_button_create("Saludar");
    Etc_button_set_style(btn, ETC_BUTTON_PRIMARY);
    Etc_button_set_clicked_callback(btn, on_greet, &label);

    Etc_widget_add_child(vbox, label);
    Etc_widget_add_child(vbox, btn);
    Etc_window_set_content(win, vbox);

    // Herramienta (ahorra CPU cuando está inactiva) vs Juego (update + draw cada frame)
    while (Etc_wait_frame(-1.0)) {}
    Etc_shutdown();
    return Etc_get_exit_code();
}`,
            },
            {
              id: 'cpp-layer',
              label: { es: '2. C++ (<etchio.hpp> + Property<T>)', en: '2. C++ (<etchio.hpp> + Property<T>)' },
              lang: 'cpp',
              filename: 'main.cpp',
              code: `#include <etchio.hpp>
#include <etchio_owned.hpp>

int main() {
    etchio::Application app(ETC_BACKEND_VULKAN);
    if (!app) return 1;

    auto win = etchio::Window::create("Etchio C++", 400, 220, ETC_WINDOW_DEFAULT);
    auto box = etchio::own(etchio::Panel(etchio::Widget::create(ETC_WIDGET_VBOX)));
    auto title = etchio::own(etchio::Label::create("Contador: 0"));
    auto btn = etchio::own(etchio::Button::create("Incrementar"));

    etchio::Property<int> count(0);
    auto sub = count.add_listener([lbl = title.get()](const int&, const int& next) {
        lbl.set_text("Contador: " + std::to_string(next));
    });

    // Los lambdas con capturas se liberan automáticamente al destruir el widget o en shutdown()
    btn->set_clicked_callback([&](EtcId) {
        count.set(count.get() + 1);
    });

    box->set_spacing(10.0f);
    box->slot_set_padding(16, 16, 16, 16);
    box->add_child(std::move(title));
    box->add_child(std::move(btn));
    win.set_content(std::move(box));

    return app.run(); // limpia ventanas, lambdas y Registry al salir del scope
}`,
            },
            {
              id: 'xml-widgets',
              label: { es: '3. XML + <Widget> + Acciones', en: '3. XML + <Widget> + Actions' },
              lang: 'xml',
              filename: 'main.xml',
              code: `<Window Title="Editor" Width="800" Height="500" Theme="GlassDark">
    <Widget Name="LabeledRow" Title="Etiqueta" Hint="">
        <HBox Spacing="8">
            <Label Text="{Title}:" Width="120"/>
            <TextInput Name="field_{Instance}" Placeholder="{Hint}" Slot.Fill="1"/>
            <Children/>
        </HBox>
    </Widget>

    <Shortcut Keys="Ctrl+S" Action="doc.save"/>
    <VBox Spacing="10" Slot.Padding="16">
        <LabeledRow Title="Proyecto" Hint="mi-app">
            <Button Text="Guardar" Style="Primary" OnClicked="doc.save"/>
        </LabeledRow>
        <TextEditor Name="code" Language="C++" LineNumbers="true" Slot.Fill="1"/>
    </VBox>
</Window>`,
              caption: {
                es: 'Cárgala con Etc_window_create_from_xml_file("main.xml") y vincula Etc_action_bind("doc.save", cb, data); cada guardado recarga en vivo sin reiniciar.',
                en: 'Load via Etc_window_create_from_xml_file("main.xml") and bind Etc_action_bind("doc.save", cb, data); saving the XML reloads live while preserving widget state.',
              },
            },
            {
              id: 'python-ffi',
              label: { es: '4. Bindings FFI (Python / otros 6)', en: '4. FFI Bindings (Python + 6 more)' },
              lang: 'python',
              filename: 'app.py',
              code: `import etchio as r

r.Etc_init(r.ETC_BACKEND_VULKAN)
window = r.Etc_window_create_from_xml("""
    <Window Title="Hello" Width="320" Height="160">
        <VBox Spacing="10" Slot.Padding="16">
            <TextInput Name="name" Placeholder="Your name"/>
            <Button Text="Greet" Style="Primary" OnClicked="greet"/>
        </VBox>
    </Window>""")

name = r.Etc_widget_find(window, "name")
r.Etc_action_bind(
    "greet",
    lambda sender, action, user: print("Hello,", r.Etc_text_input_get_text(name)),
)

while r.Etc_wait_frame(-1.0):
    pass
r.Etc_shutdown()`,
            },
          ],
        },
      ],
    },
    {
      id: 'core-lifecycle-api',
      title: {
        es: 'Núcleo C11: ciclo de vida, bucle, hilos y errores',
        en: 'C11 core: lifecycle, loop, threading & errors',
      },
      lead: {
        es: 'Reglas de oro: todo EtcId es un handle uint32 de tipo+generación (jamás puntero crudo; 0 y ETC_INVALID_ID nunca son válidos); toda llamada sin marca thread-safe debe ejecutarse en el UI thread que invocó Etc_init().',
        en: 'Core contracts: every EtcId is a uint32 handle encoding type + generation (0 and ETC_INVALID_ID are never valid); unless explicitly marked thread-safe, calls must run on the UI thread.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-etchio-core',
          title: {
            es: 'Inicialización, contextos y bucle de frames (etchio_core.h / etchio_context.h)',
            en: 'Initialization, explicit contexts & main loop (etchio_core.h / etchio_context.h)',
          },
          entries: [
            {
              signature: 'int Etc_init(EtcBackendKind backend);\nint Etc_init_ex(const EtcInitDesc* desc);\nvoid Etc_shutdown(void);\nint Etc_is_initialized(void);\nconst char* Etc_get_version(void);',
              description: {
                es: 'Etc_init() inicia un backend integrado (ETC_BACKEND_VULKAN, ETC_BACKEND_NULL, ETC_BACKEND_SOFTWARE; rechaza ETC_BACKEND_OTHER). Etc_init_ex() recibe EtcInitDesc (backend, app_name, worker_threads, disable_render_thread, disable_vsync, enable_validation, headless, ui_scale; campos en 0 toman valores por defecto). Etc_shutdown() destruye todas las ventanas, widgets, fuentes y detiene hilos auxiliares.',
                en: 'Etc_init() initializes built-in backends (VULKAN, NULL, SOFTWARE; refuses ETC_BACKEND_OTHER). Etc_init_ex() takes zero-defaultable EtcInitDesc settings. Etc_shutdown() tears down every resource, window, and worker thread cleanly.',
              },
              returns: {
                es: 'ETC_TRUE en éxito; ETC_FALSE ante error (consulta Etc_error_get_last).',
                en: 'ETC_TRUE on success; ETC_FALSE on failure (inspect via Etc_error_get_last).',
              },
            },
            {
              signature: 'EtcContext* Etc_context_create(const EtcContextDesc* desc);\nint Etc_context_start(EtcContext* ctx);\nvoid Etc_context_stop(EtcContext* ctx);\nvoid Etc_context_destroy(EtcContext* ctx);\nint Etc_context_register_backend(EtcContext* ctx, const char* name, EtcBackendFactory factory, void* user_data);\nint Etc_context_has_backend(EtcContext* ctx, const char* name);',
              badge: { es: 'Backends custom / ciclo aislado', en: 'Custom backends / isolated contexts' },
              description: {
                es: 'Permiten construir un contexto explícito antes de iniciarlo para registrar backends personalizados por nombre ("my-gl") mediante Etc_context_register_backend() antes de Etc_context_start(). Un contexto es de un solo uso tras Etc_context_stop().',
                en: 'Builds an explicit context before startup so custom named backends can be registered via Etc_context_register_backend() prior to Etc_context_start(). Contexts are single-use after stop.',
              },
            },
            {
              signature: 'int Etc_draw_frame(void);\nint Etc_wait_frame(double timeout_seconds);\nvoid Etc_quit(int exit_code);\nint Etc_get_exit_code(void);\nint Etc_is_running(void);\nvoid Etc_poll_events(void);\nvoid Etc_wait_events(double timeout_seconds);\nvoid Etc_set_frame_callback(EtcFrameCallback callback, void* user_data);\ndouble Etc_get_delta_time(void);\ndouble Etc_get_time(void);',
              description: {
                es: 'Dos estrategias de bucle sin secuestrar main(): Etc_draw_frame() drena eventos, corre tareas/timers y emite un frame inmediato ideal para motores/juegos; Etc_wait_frame(timeout) duerme hasta que ocurra input, animación o redibujo pendiente (pasando -1.0 para dormir sin límite en herramientas desktop). Etc_set_frame_callback sigue ejecutándose aun cuando Windows bloquea tu bucle al arrastrar el borde de la ventana. Etc_quit() y Etc_get_time() son thread-safe.',
                en: 'Two non-blocking loop strategies without owning main(): Etc_draw_frame() pumps events and renders immediately for engines; Etc_wait_frame(-1.0) sleeps at 0% CPU until events, timers, or spring animations wake it. Etc_set_frame_callback keeps ticking even during OS modal resize/drag loops. Etc_quit() and Etc_get_time() are thread-safe.',
              },
            },
            {
              signature: 'void Etc_set_ui_scale(float scale);\nvoid Etc_set_vsync(int enabled);\nvoid Etc_set_animations_enabled(int enabled);\nvoid Etc_set_animation_speed(float speed);\nvoid Etc_set_animation_time_step(double seconds);',
              description: {
                es: 'Controla escala global (0.25..4.0), sincronía vertical, desactivación instantánea de resortes para accesibilidad o tests deterministas (Etc_set_animations_enabled(ETC_FALSE)) y paso temporal fijo por frame (Etc_set_animation_time_step > 0) útil al grabar capturas o pruebas golden.',
                en: 'Controls global UI scaling (0.25..4.0), VSync, instant animations for reduced motion or test assertions, speed multiplier, and deterministic fixed animation timestep for repeatable screenshots/tests.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-etchio-threads-memory-actions',
          title: {
            es: 'Asignador TLSF, multihilo, acciones por nombre y manejo de errores',
            en: 'TLSF memory allocator, threading, named actions & error recovery',
          },
          entries: [
            {
              signature: 'void Etc_set_allocator(const EtcAllocator* allocator);\nconst EtcAllocator* Etc_allocator_get_system(void);\nvoid* Etc_memory_alloc(size_t size);\nvoid* Etc_memory_realloc(void* ptr, size_t size);\nvoid Etc_memory_free(void* ptr);\nvoid Etc_memory_get_stats(EtcMemoryStats* stats);\nint Etc_memory_check(void);\nvoid Etc_memory_trim(void);',
              badge: { es: 'Thread-safe · TLSF O(1)', en: 'Thread-safe · O(1) TLSF' },
              description: {
                es: 'Por defecto Etchio usa su heap TLSF por regiones de 4 MB alineado a 16 bytes en lugar de malloc(). Puedes reemplazarlo antes de Etc_init() con Etc_set_allocator() o pasar Etc_allocator_get_system() (o variable ETC_ALLOCATOR=system) para depurar con Valgrind/profilers. Tras Etc_shutdown(), stats->allocation_count debe ser 0.',
                en: 'By default Etchio uses a 16-byte-aligned O(1) TLSF heap carved in 4 MB regions rather than malloc(). Override before Etc_init() or pass Etc_allocator_get_system() (or env ETC_ALLOCATOR=system) for malloc-based profilers. After Etc_shutdown(), stats->allocation_count == 0 confirms zero leaks.',
              },
            },
            {
              signature: 'void Etc_task_post(EtcTaskCallback task, void* user_data);\nvoid Etc_task_run_async(EtcTaskCallback task, void* user_data);\nvoid Etc_parallel_for(EtcUint count, EtcUint grain, EtcParallelRangeCallback function, void* user_data);\nvoid Etc_wake_up(void);\nint Etc_is_ui_thread(void);\nEtcId Etc_timer_create(double interval_seconds, int repeat, EtcTimerCallback callback, void* user_data);\nvoid Etc_timer_destroy(EtcId timer);',
              badge: { es: 'Concurrency', en: 'Concurrency' },
              description: {
                es: 'Etc_task_run_async() lanza trabajo en los worker threads; cuando termina, usa Etc_task_post() (thread-safe) para volver al UI thread con seguridad y despertar a Etc_wait_frame(). Etc_parallel_for() particiona [0, count) en bloques de máximo grain. Los timers puntuales (repeat = ETC_FALSE) se autodestruyen tras dispararse.',
                en: 'Run background work with Etc_task_run_async(), then marshal results safely back to the UI thread via Etc_task_post() (which wakes Etc_wait_frame()). Etc_parallel_for() distributes ranges across workers + caller; one-shot timers self-delete upon firing.',
              },
            },
            {
              signature: 'void Etc_action_bind(const char* name, EtcActionCallback callback, void* user_data);\nvoid Etc_action_unbind(const char* name);\nvoid Etc_action_fire(const char* name, EtcId sender);\nvoid Etc_action_set_default_handler(EtcActionCallback callback, void* user_data);',
              badge: { es: 'Desacoplamiento XML / Código', en: 'XML / Code decoupling' },
              description: {
                es: 'Conecta eventos de botones, menús, sliders o atajos por nombre lógico ("file.save"). Se resuelven dinámicamente cuando ocurren (pueden registrarse antes o después de construir los widgets).',
                en: 'Routes widget events and keyboard shortcuts by logical name (e.g. "file.save"). Names resolve dynamically at dispatch time so bindings work regardless of creation order.',
              },
            },
            {
              signature: 'EtcError Etc_error_get_last(const char** detail, EtcSeverity* severity);\nvoid Etc_error_set_callback(EtcErrorCallback callback);\nconst char* Etc_error_to_string(EtcError error);\nEtc_check(); /* macro */\nvoid Etc_set_device_reset_callback(EtcDeviceResetCallback callback, void* user_data);\nvoid Etc_window_get_frame_stats(EtcId window, EtcFrameStats* stats);',
              description: {
                es: 'El error callback recibe (code, severity, detail) en el hilo donde ocurrió (UI o render thread para capas de validación Vulkan). Etc_set_device_reset_callback se dispara tras pérdida de GPU: Etchio reconstruye automáticamente superficies, fuentes, shaders, texturas desde archivo y texturas pequeñas <= 256x256, mientras la app solo re-sube texturas de píxeles grandes y recursos externos.',
                en: 'Error callback receives (code, severity, detail) on the raising thread (render thread for Vulkan validation). Device-reset callback notifies the UI thread after automatic recovery of surfaces, fonts, shaders, file textures, and <= 256x256 textures so the app only re-uploads large pixel textures.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'windows-and-layout',
      title: {
        es: 'Ventanas, Árbol de Widgets y Slots Slate',
        en: 'Windows, Widget Tree & Slate Slots',
      },
      lead: {
        es: 'Cada widget mide primero su tamaño deseado (pasada ascendente) y su panel padre lo acomoda dentro del rectángulo disponible (pasada descendente) leyendo el slot almacenado en el propio hijo.',
        en: 'Widgets first compute their bottom-up desired size, then parent panels arrange children top-down by inspecting the child-owned slot.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-etchio-window',
          title: {
            es: 'Ventanas OS, entradas sintéticas y captura (etchio_window.h)',
            en: 'OS Windows, synthetic input & capture (etchio_window.h)',
          },
          entries: [
            {
              signature: 'EtcId Etc_window_create(const char* title, int width, int height, EtcUint flags);\nvoid Etc_window_destroy(EtcId window);\nvoid Etc_window_set_content(EtcId window, EtcId widget);\nEtcId Etc_window_get_content(EtcId window);',
              description: {
                es: 'Crea una ventana nativa (Win32, X11, Cocoa) en unidades lógicas combinando flags: ETC_WINDOW_DEFAULT, NO_RESIZE, HIDDEN, BORDERLESS, MAXIMIZED, CUSTOM_HEADER (elimina la barra del SO manteniendo resize/snap nativo) y TRANSPARENT (canal alfa hacia el compositor). set_content entrega propiedad del árbol raíz a la ventana.',
                en: 'Creates an OS window in logical units with bitmask flags (DEFAULT, NO_RESIZE, HIDDEN, BORDERLESS, MAXIMIZED, CUSTOM_HEADER keeping native resize/snap, TRANSPARENT compositing). set_content transfers root widget ownership to the window.',
              },
            },
            {
              signature: 'int Etc_window_set_backdrop(EtcId window, EtcBackdrop backdrop);\nint Etc_window_set_opacity(EtcId window, float opacity);\nint Etc_window_set_topmost(EtcId window, int topmost);\nvoid Etc_window_set_icon(EtcId window, const uint8_t* rgba, int width, int height);\nvoid Etc_window_set_clear_color(EtcId window, float r, float g, float b, float a);\nvoid Etc_window_set_background(EtcId window, EtcId texture);\nfloat Etc_window_get_scale(EtcId window);\nvoid Etc_window_get_framebuffer_size(EtcId window, int* width, int* height);',
              description: {
                es: 'Backdrop admite ETC_BACKDROP_NONE, TRANSPARENT, BLUR, ACRYLIC y MICA (Windows 11; fallback automático a blur/transparencia según SO/compositor). Usa get_scale() para convertir unidades lógicas a píxeles físicos.',
                en: 'Configures desktop backdrop effects (NONE, TRANSPARENT, BLUR, ACRYLIC, MICA with graceful OS fallback), clear color/wallpaper texture, icon, DPI scale factor, and physical framebuffer dimensions.',
              },
            },
            {
              signature: 'void Etc_window_register_shortcut(EtcId window, EtcKey key, EtcUint modifiers, const char* action);\nvoid Etc_window_set_close_callback(EtcId window, EtcWindowCloseCallback cb, void* u);\nvoid Etc_window_set_resize_callback(EtcId window, EtcWindowResizeCallback cb, void* u);\nvoid Etc_window_set_drop_callback(EtcId window, EtcDropCallback cb, void* u);\nvoid Etc_window_set_event_hook(EtcId window, EtcWindowEventHook hook, void* u);',
              description: {
                es: 'Atajos de teclado por ventana ligados a nombres de acción, callbacks de cierre/redimensionado/arrastrar-y-soltar desde explorador externo y hook de inspección global de eventos.',
                en: 'Window-level keyboard shortcuts routed to named actions, close/resize/external-drop handlers, and global window event hooks.',
              },
            },
            {
              signature: 'void Etc_window_inject_mouse_move(EtcId window, float x, float y);\nvoid Etc_window_inject_mouse_button(EtcId window, EtcMouseButton button, int pressed);\nvoid Etc_window_inject_mouse_wheel(EtcId window, float wheel_x, float wheel_y);\nvoid Etc_window_inject_key(EtcId window, EtcKey key, int pressed, EtcUint modifiers);\nvoid Etc_window_inject_text(EtcId window, const char* text);\nuint8_t* Etc_window_capture(EtcId window, int* width, int* height);',
              badge: { es: 'Auto-testing', en: 'Self-testing' },
              description: {
                es: 'Inyecta entrada sintética completa en tests automatizados sin mover el ratón real y captura el framebuffer renderizado en píxeles RGBA8 empaquetados (libera con Etc_pixels_free() o etchio::raii::PixelBuffer; premultiplicado cuando ETC_WINDOW_TRANSPARENT está activo).',
                en: 'Injects synthetic pointer/key/text events for automated headless UI tests and captures rendered RGBA8 frames (free via Etc_pixels_free() or etchio::raii::PixelBuffer).',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-etchio-widget-slots',
          title: {
            es: 'Árbol de Widgets, Slots Slate y Transiciones (etchio_widget.h)',
            en: 'Widget Tree, Slate Slots & Transitions (etchio_widget.h)',
          },
          entries: [
            {
              signature: 'EtcId Etc_widget_create(EtcWidgetType type);\nvoid Etc_widget_destroy(EtcId widget);\nEtcId Etc_widget_add_child(EtcId parent, EtcId child);\nEtcId Etc_widget_insert_child(EtcId parent, EtcId child, int index);\nvoid Etc_widget_remove_child(EtcId parent, EtcId child);\nvoid Etc_widget_clear_children(EtcId parent);\nEtcId Etc_widget_find(EtcId scope, const char* name);',
              description: {
                es: 'Todo widget nace sin padre hasta que se inserta con add_child/insert_child (cuyo retorno es child, permitiendo anidar llamadas; si ya tenía padre se mueve). remove_child desprende sin destruir; find() recorre el subárbol completo por su Name XML o Etc_widget_set_name().',
                en: 'Widgets are created parentless and transferred to a parent via add_child/insert_child (re-parenting automatically; returns child for call nesting). remove_child detaches without destroying; find() walks descendants by Name.',
              },
            },
            {
              signature: 'void Etc_slot_set_padding(EtcId child, float left, float top, float right, float bottom);\nvoid Etc_slot_set_halign(EtcId child, EtcHAlign align);\nvoid Etc_slot_set_valign(EtcId child, EtcVAlign align);\nvoid Etc_slot_set_auto(EtcId child);\nvoid Etc_slot_set_fill(EtcId child, float coefficient);\nvoid Etc_slot_set_max_size(EtcId child, float max_size);\nvoid Etc_slot_set_grid(EtcId child, int column, int row);\nvoid Etc_slot_set_grid_span(EtcId child, int column_span, int row_span);\nvoid Etc_slot_set_anchors(EtcId child, float min_x, float min_y, float max_x, float max_y);\nvoid Etc_slot_set_position(EtcId child, float x, float y);\nvoid Etc_slot_set_size(EtcId child, float width, float height);\nvoid Etc_slot_set_alignment(EtcId child, float x, float y);\nvoid Etc_slot_set_title(EtcId child, const char* title);',
              badge: { es: 'Layout Slate', en: 'Slate layout' },
              description: {
                es: 'Configura el slot guardado en child: VBox/HBox leen auto/fill/max_size (y Splitter usa fill como proporción de panel); Grid/UniformGrid leen cell/span; Canvas usa anchors/position/size/alignment (pivot 0..1); TabView lee title; los valores irrelevantes para el panel padre actual se ignoran sin error.',
                en: 'Configures the child-stored layout slot: VBox/HBox use auto/fill/max_size (Splitter uses fill ratio); Grid/UniformGrid read column/row/span; Canvas reads anchors/position/size/alignment; TabView reads title. Unused fields for a parent panel are harmlessly ignored.',
              },
            },
            {
              signature: 'void Etc_widget_set_visibility(EtcId widget, EtcVisibility vis);\nvoid Etc_widget_set_enabled(EtcId widget, int enabled);\nvoid Etc_widget_set_opacity(EtcId widget, float opacity);\nvoid Etc_widget_set_transition(EtcId widget, EtcTransition transition, float delay_seconds);\nvoid Etc_widget_play_transition(EtcId widget, EtcTransition transition, float delay_seconds);\nvoid Etc_widget_set_window_drag(EtcId widget, int enabled);\nEtcId Etc_widget_hit_test(EtcId root, float x, float y);\nEtcId Etc_widget_pick(EtcId root, float x, float y);',
              description: {
                es: 'Visibility distingue ETC_VISIBLE, ETC_HIDDEN (ocupa lugar en layout sin dibujarse) y ETC_COLLAPSED (colapsado sin espacio). Las transiciones (FADE, POP, ZOOM, FLY_UP/DOWN/LEFT/RIGHT, DROP, SLIDE_LEFT/RIGHT) animan visualmente sin alterar el layout vecino. hit_test() respeta hit-testing mientras pick() alcanza también etiquetas/paneles estáticos (usado por inspectores/designer).',
                en: 'Supports VISIBLE, HIDDEN (reserves space), and COLLAPSED (zero layout size). Transitions animate visually with zero layout reflow. hit_test() finds interactive targets whereas pick() also picks static labels/containers for UI inspectors.',
              },
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'etchio-panels-summary',
            caption: {
              es: 'Todos los paneles de etchio_layout.h + etchio_shell.h',
              en: 'All layout & shell panels in etchio_layout.h + etchio_shell.h',
            },
            headers: [
              { es: 'Panel (EtcWidgetType / Tag XML)', en: 'Panel (Type / XML tag)' },
              { es: 'Regla de hijos y API clave', en: 'Child policy & key functions' },
            ],
            rows: [
              { monoFirst: true, cells: ['VBox / HBox / WrapBox', { es: 'Múltiples hijos con Etc_panel_set_spacing(panel, spacing); WrapBox envuelve a nueva fila al agotar ancho.', en: 'Multiple children with Etc_panel_set_spacing(); WrapBox wraps to next line when full.' }] },
              { monoFirst: true, cells: ['Grid / UniformGrid', { es: 'Grid configura pesos vía Etc_grid_set_column_fill/row_fill; UniformGrid reparte celdas iguales con set_columns / set_min_cell_size.', en: 'Grid uses column/row fill weights; UniformGrid sizes equal cells via set_columns / set_min_cell_size.' }] },
              { monoFirst: true, cells: ['Overlay / Canvas / Switcher', { es: 'Overlay apila hijos; Canvas coloca por anclas 0..1; Switcher muestra solo el hijo index activo.', en: 'Overlay stacks children; Canvas anchors in 0..1 space; Switcher renders active index only.' }] },
              { monoFirst: true, cells: ['Border / SizeBox / BackgroundBlur', { es: 'Contienen 1 hijo: Border dibuja fondo/borde/sombra/material; SizeBox fuerza AspectRatio; BackgroundBlur desenfoca (PLAIN, FROSTED, GLASS, NATIVE compositor SO).', en: 'Single-child wrappers: Border styles frame/shadow/material; SizeBox enforces AspectRatio; BackgroundBlur applies PLAIN/FROSTED/GLASS/OS NATIVE backdrop blur.' }] },
              { monoFirst: true, cells: ['ScrollBox / Splitter / TabView / Expander', { es: 'ScrollBox desplaza con inercia de resortes; Splitter redimensiona paneles; TabView gestiona pestañas cerrables; Expander pliega su contenido.', en: 'Spring-inertia ScrollBox, draggable Splitter, closable TabView, and collapsible Expander.' }] },
              { monoFirst: true, cells: ['HeaderBar / DockArea / Island', { es: 'HeaderBar reemplaza barra del título en CUSTOM_HEADER; DockArea soporta tearing a ventanas flotantes y save/load layout; Island se despliega en el borde superior.', en: 'Custom HeaderBar for window chrome, tearable DockArea with layout serialization, and foldable Island capsule.' }] },
            ],
          },
        },
      ],
    },
    {
      id: 'controls-tools-api',
      title: {
        es: 'Controles, Editor, Herramientas, Viewports y WebView',
        en: 'Controls, TextEditor, Tools, Viewports & WebView',
      },
      lead: {
        es: 'Catálogo completo de controles de interacción, editor de código multilenguaje, herramientas de autoría, diálogos nativos, dibujo custom con resortes y vistas embebidas GPU o Chromium.',
        en: 'Complete overview of interactive controls, multi-language code editor, node/timeline tools, native dialogs, spring-based custom drawing, GPU viewports, and WebView.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-etchio-controls',
          title: {
            es: 'Controles, listas virtualizadas y mosaicos (etchio_controls.h)',
            en: 'Controls, virtualized lists & tile grids (etchio_controls.h)',
          },
          collapsible: true,
          defaultOpen: true,
          summaryLabel: {
            es: 'Ver referencia de Label, Button, Checkbox, Slider, SpinBox, ComboBox, ListView, TreeView, TileView y Menús',
            en: 'Inspect Label, Button, Checkbox, Slider, SpinBox, ComboBox, ListView, TreeView, TileView & Menus',
          },
          entries: [
            {
              signature: 'EtcId Etc_label_create(const char* text);\nvoid Etc_label_set_markdown(EtcId label, int enabled);\nvoid Etc_label_set_link_callback(EtcId label, EtcLabelLinkCallback cb, void* u);\nEtcId Etc_button_create(const char* text);\nvoid Etc_button_set_style(EtcId button, EtcButtonStyle style);\nEtcId Etc_checkbox_create(const char* text);\nvoid Etc_checkbox_set_style(EtcId cb, EtcCheckboxStyle style);',
              description: {
                es: 'Atajos dedicados de creación + Etc_widget_create(type) para todos los demás controles. Label renderiza Markdown completo (#, negrita, código resaltado, tablas e imágenes http/https asíncronas); Checkbox unifica casilla, radio (exclusivo dentro del mismo padre) y switch.',
                en: 'Dedicated constructors plus Etc_widget_create(type) for all controls. Label renders rich Markdown + async remote images; Checkbox unifies CHECK, sibling-exclusive RADIO, and SWITCH toggles.',
              },
            },
            {
              signature: 'void Etc_slider_set_range / _set_step / _set_value / _set_changed_callback(...);\nvoid Etc_progress_bar_set_value(EtcId pb, float value);\nvoid Etc_text_input_set_placeholder / _set_password / _set_max_length / _set_changed_callback / _set_committed_callback(...);\nvoid Etc_spin_box_set_range / _set_step / _set_decimals / _set_value(...);\nint Etc_combo_box_add_item / _set_selected / _set_changed_callback(...);',
              description: {
                es: 'Controles escalares y de entrada en una línea: TextInput dispara changed al editar y committed (más su acción) al pulsar Enter; SpinBox admite arrastre horizontal para scrubbing, rueda del ratón o edición manual.',
                en: 'Scalar and single-line inputs: TextInput fires changed per keystroke and committed + action on Enter; SpinBox supports horizontal drag scrubbing, wheel stepping, and direct text editing.',
              },
            },
            {
              signature: 'int Etc_list_view_add_item(EtcId lv, const char* text);\nvoid Etc_list_view_set_virtual_items(EtcId lv, int count, EtcListItemTextCallback cb, void* u);\nEtcId Etc_tree_view_add_item(EtcId tv, EtcId parent_item, const char* text);\nvoid Etc_tree_view_set_multi_select(EtcId tv, int enabled);\nvoid Etc_tile_view_set_items(EtcId tv, int count, EtcTileItemCallback cb, void* u);\nvoid Etc_tile_view_set_tile_size(EtcId tv, float w, float h, float icon_size);',
              badge: { es: 'Virtualizados', en: 'Virtualized' },
              description: {
                es: 'ListView, TreeView y TileView solo evalúan y pintan filas/mosaicos visibles en pantalla. El modo virtual pide únicamente las cadenas/ítems visibles al callback UI; TreeView y TileView añaden multi-selección Ctrl/Shift/banda elástica, menús contextuales e inicio de drag & drop.',
                en: 'ListView, TreeView, and TileView process only visible rows/tiles. Virtual callbacks compute items lazily on scroll; TreeView and TileView add Ctrl/Shift/lasso multi-select, context menus, and drag payloads.',
              },
            },
            {
              signature: 'EtcId Etc_menu_add_menu(EtcId bar_or_menu, const char* title);\nEtcId Etc_menu_add_item(EtcId menu, const char* text);\nvoid Etc_menu_item_set_shortcut(EtcId item, EtcKey key, EtcUint modifiers);\nvoid Etc_menu_open(EtcId menu, EtcId window, float x, float y);',
              description: {
                es: 'Soporta MenuBar de ventana, submenús anidados, ítems chequeables, iconos y apertura manual como menú contextual en (x, y) o vinculado con Etc_widget_set_context_menu().',
                en: 'Builds menu bars, nested submenus, checkable items, icons, shortcut bindings, and context menus opened manually or bound to any widget.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-etchio-editor-tools',
          title: {
            es: 'Editor de texto, DockArea, Herramientas y Diálogos (text_editor / shell / tools / dialogs)',
            en: 'TextEditor, DockArea, Creative Tools & Dialogs',
          },
          collapsible: true,
          defaultOpen: true,
          summaryLabel: {
            es: 'Ver APIs de TextEditor (13+ lenguajes), DockArea, ColorPicker, Timeline, NodeGraph, BlockEditor y Diálogos',
            en: 'Inspect TextEditor (13+ languages), DockArea, ColorPicker, Timeline, NodeGraph, BlockEditor & Dialogs',
          },
          entries: [
            {
              signature: 'EtcId Etc_text_editor_create(const char* text);\nvoid Etc_text_editor_set_language(EtcId editor, const char* name);\nint Etc_language_register(const EtcLanguageDesc* desc);\nvoid Etc_text_editor_set_completion_callback(EtcId editor, EtcCompletionCallback cb, void* u);\nvoid Etc_text_editor_add_completion(EtcId editor, const char* text, const char* detail);\nvoid Etc_text_editor_add_marker(EtcId editor, int line, int from_col, int to_col, EtcMarkerKind kind, const char* msg);',
              description: {
                es: 'Editor multilínea UTF-8 con undo/redo, números de línea, ajuste de línea, sangría automática, emparejado de delimitadores y colores built-in para C, C++, C#, Java, JavaScript, TypeScript, Python, Rust, GLSL, JSON, CSS, XML y HTML (más Markdown). Acepta completado externo (LSP) y subrayados de diagnósticos.',
                en: 'UTF-8 multi-line code editor with undo/redo, line numbers, wrap, auto-indent, bracket matching, and built-in lexers for 13+ languages (plus extensible Etc_language_register), completion hooks, and diagnostic squiggle markers.',
              },
            },
            {
              signature: 'EtcId Etc_dock_area_create(void);\nvoid Etc_dock_area_add_panel(EtcId area, EtcId panel, const char* title, EtcDockSide side, EtcId relative, float size);\nvoid Etc_dock_area_set_tearable(EtcId area, int tearable);\nEtcId Etc_dock_area_float_panel(EtcId area, EtcId panel, int x, int y);\nconst char* Etc_dock_area_save_layout(EtcId area);\nint Etc_dock_area_load_layout(EtcId area, const char* layout);',
              description: {
                es: 'Sistema de paneles acoplables estilo IDE que permite dividir hacia Left/Right/Top/Bottom/Tab, desprender pestañas en ventanas OS independientes (tearable) y serializar/restaurar toda la geometría del workspace como cadena de texto.',
                en: 'IDE-grade docking workspace supporting directional/tabbed splits, tearing panels out into floating OS windows, and layout state serialization/restoration.',
              },
            },
            {
              signature: 'EtcId Etc_color_picker_create(void);\nEtcId Etc_timeline_create(void);       /* tracks, clips, keys, markers, snapping */\nEtcId Etc_node_graph_create(void);     /* nodos con widgets embebidos, pines tipados y cables animables */\nEtcId Etc_block_editor_create(void);   /* bloques encajables estilo Scratch con categorías, palette y save/load */',
              description: {
                es: 'Cuatro herramientas listas para usar en editores multimedia o motores: ColorPicker (HSV/RGB/Hex/alpha/swatches), Timeline con pistas y keyframes, NodeGraph que puede hospedar controles Etchio reales dentro de cada nodo, y BlockEditor serializable.',
                en: 'Four production editor tools: ColorPicker, keyframe/clip Timeline, NodeGraph (embedding real Etchio widgets inside nodes with physics-style flowing wires), and Scratch-style BlockEditor.',
              },
            },
            {
              signature: 'void Etc_dialog_open(EtcId win, EtcId content, EtcDialogClosedCallback cb, void* u);\nint Etc_dialog_run(EtcId win, EtcId content);\nEtcMessageResult Etc_message_box(EtcId win, const char* title, const char* text, EtcMessageButtons buttons);\nconst char* Etc_file_dialog_open / _save / _select_folder(const EtcFileDialogDesc* desc);\nEtcId Etc_file_browser_create(void);\nint Etc_file_register_memory(const char* path, const void* data, size_t size, int copy);',
              description: {
                es: 'Soporta diálogos modales bloqueantes o por callback, cuadros de mensaje del sistema, selectores nativos de archivo, widget FileBrowser embebible y sistema virtual de archivos en memoria (Etc_file_register_memory) compartido por fuentes, imágenes, XML y temas.',
                en: 'Modal dialogs, native message boxes, OS file pickers, embeddable FileBrowser widget, and in-memory virtual files (Etc_file_register_memory) resolved seamlessly by fonts, textures, XML, and themes.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-etchio-draw-viewport-web',
          title: {
            es: 'Dibujo Custom, Viewports GPU (3 modos) y etchio_web (<WebView>)',
            en: 'Custom Drawing, GPU Viewports (3 modes) & etchio_web (<WebView>)',
          },
          entries: [
            {
              signature: 'void Etc_custom_set_paint_callback(EtcId widget, EtcPaintCallback cb, void* u);\nvoid Etc_custom_set_measure_callback(EtcId widget, EtcMeasureCallback cb, void* u);\nvoid Etc_draw_rect / _rect_outline / _circle / _line / _curve / _triangle / _image / _text / _glass / _shader(...);\nfloat Etc_draw_spring(EtcPainter* p, EtcSpring* spring, float target, EtcMotion motion);',
              description: {
                es: 'Permite programar widgets 100% propios medidos y dibujados en unidades lógicas (Etc_widget_create(ETC_WIDGET_CUSTOM)). Etc_draw_spring integra la física de resortes (SNAPPY, SMOOTH, BOUNCY, WOBBLY) directamente en el paint callback y mantiene la ventana animando hasta que el resorte reposa.',
                en: 'Paint custom widgets in logical coordinates via SDF/instanced GPU primitives and glass/shader effects. Etc_draw_spring steps smooth iOS-style springs and requests frames automatically while settling.',
              },
            },
            {
              signature: '/* Modo 1 — Textura (zero-copy Vulkan o CPU update) */\nvoid Etc_viewport_set_texture(EtcId vp, EtcId texture);\nvoid Etc_viewport_set_flip_y(EtcId vp, int flip);\n\n/* Modo 2 — Draw callback dentro del render pass de Etchio */\nvoid Etc_viewport_set_draw_callback(EtcId vp, EtcViewportDrawCallback cb, void* u);\n\n/* Modo 3 — Ventana OS hija dedicada */\nint Etc_viewport_set_native(EtcId vp, int enabled);\nint Etc_viewport_get_native_handle(EtcId vp, EtcNativeWindow* native);',
              badge: { es: '3 modos gráficos', en: '3 graphics modes' },
              description: {
                es: 'Incrusta motores externos en tu layout: (1) textura renderizada por tu app (zero-copy desde VkImageView con Etc_vulkan_texture_create_from_image_view, memoria compartida GL_EXT_memory_object o Etc_texture_update), (2) render directo recibiendo VkCommandBuffer y scissor ya aplicados en el render thread, o (3) HWND / X11 Window propio para adjuntar otro swapchain OpenGL/Direct3D/Vulkan.',
                en: 'Three viewport integration paths: (1) texture composite (zero-copy VkImageView, GL shared memory, or CPU pixel upload), (2) inline render-thread draw callback with pre-configured scissor/VkCommandBuffer, or (3) child native OS window (HWND/XID) for arbitrary foreign swapchains.',
              },
            },
            {
              signature: '#include <etchio_web.h>\nint Etc_web_is_available(void);\nvoid Etc_web_register_xml(void);\nEtcId Etc_web_view_create(void);\nvoid Etc_web_view_load_url / _load_file / _load_html(...);\nvoid Etc_web_view_run_javascript(EtcId view, const char* script, EtcWebResultCallback cb, void* u);\nvoid Etc_web_view_set_message_callback(EtcId view, EtcWebMessageCallback cb, void* u);',
              badge: { es: 'Chromium externo', en: 'External Chromium' },
              description: {
                es: 'No empaqueta ningún navegador: descubre Edge/Chrome/Chromium instalado y se comunica mediante DevTools Protocol (~3000 líneas C), enviando textura PNG o JPEG al widget, reenviando entrada y habilitando puente bidireccional JS (window.etchio.postMessage(val)). En XML habilita <WebView>.',
                en: 'Drives an already-installed Chromium/Edge browser out-of-process over DevTools (~3K LOC) streaming PNG/JPEG frame textures, input events, and two-way JS messaging (window.etchio.postMessage). Registers XML <WebView> when Etc_web_register_xml() is called.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp-and-xml-api',
      title: {
        es: 'Capa C++ Reactiva y Motor Declarativo XML',
        en: 'Reactive C++ Layer & Declarative XML Engine',
      },
      lead: {
        es: 'Tanto bindings/cpp/etchio.hpp como el motor etchio_xml.h eliminan errores de ciclo de vida sin sacrificar compatibilidad directa con la ABI C.',
        en: 'Both bindings/cpp/etchio.hpp and etchio_xml.h eliminate manual lifetime hazards while keeping full 1:1 interoperability with the C ABI.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-etchio-cpp',
          title: {
            es: 'etchio.hpp + etchio_owned.hpp — Wrappers, Lambdas y Reactividad (C++11+)',
            en: 'etchio.hpp + etchio_owned.hpp — Wrappers, Lambdas & Reactivity (C++11+)',
          },
          entries: [
            {
              signature: 'class etchio::Application;\nclass etchio::Handle;           /* Widget, Button, Label, Window, TextEditor, DockArea... */\ntemplate <typename T> class etchio::Owned;\ntemplate <typename T> Owned<T> etchio::own(T handle) noexcept;\nclass etchio::detail::CStr;     /* const char*, std::string, y std::string_view en C++17 */',
              description: {
                es: 'Application llama a Etc_init / Etc_init_ex y garantiza shutdown() al salir del scope. Los wrappers (Window, Button, Panel, etc.) tienen tamaño de un EtcId sin sobrecarga y no destruyen por sí solos; envuelve objetos recién creados en Owned<T> con etchio::own(...) y transfiérelos con std::move() a add_child() o set_content().',
                en: 'Application manages init/shutdown RAII order. Handle subclasses stay lightweight non-owning references convertible to EtcId; wrap newly created handles in move-only Owned<T> via etchio::own(...) and transfer ownership into add_child() / set_content().',
              },
            },
            {
              signature: '/* Sobrecargas de callbacks con lambdas y limpieza automática */\ngreet.set_clicked_callback([&](EtcId) { ... });\netchio::action_bind("file.save", [&](EtcId, const char*) { ... });',
              badge: { es: 'Registry RAII', en: 'RAII Registry' },
              description: {
                es: 'Toda función C que recibe puntero + user_data posee sobrecarga en C++ para cualquier callable (incluido lambda con capturas). Registry destruye la captura automáticamente cuando el widget se elimina (por padre, ventana o shutdown()), y difiere su borrado si el propio callback reemplaza o destruye su widget durante la ejecución.',
                en: 'Every C callback function has a C++ overload accepting stateful lambdas without trailing user_data. Registry releases captures automatically upon widget destruction or shutdown() and defers freeing while a callback is actively running.',
              },
            },
            {
              signature: 'template <typename T> class etchio::Property {\n    const T& get() const;\n    bool set(const T& new_value);\n    Subscription add_listener(std::function<void(const T&, const T&)> listener);\n    bool bind(Property<T>& source); void unbind(); bool is_bound() const;\n    bool bind_bidirectional(Property<T>& other); void unbind_bidirectional(Property<T>& other);\n};',
              badge: { es: 'Solo UI thread', en: 'UI thread only' },
              description: {
                es: 'Enlaces de datos observables uno-a-uno o bidireccionales con detección de ciclos, bloqueo contra recursión infinita (límite de profundidad 32) y Subscription RAII (cancel()/detach()). set() se rechaza (retorna false) si la propiedad está enlazada unidireccionalmente.',
                en: 'One-way and bidirectional reactive data binding with cycle prevention, recursion depth guard (cap: 32), and move-only Subscription RAII tokens (cancel()/detach()). Requires T equality-comparable.',
              },
            },
            {
              signature: 'template <typename T> class etchio::ObservableList {\n    void push_back(const T& / T&&);\n    bool insert(std::size_t index, T value);\n    bool erase(std::size_t index); bool set(std::size_t index, T value);\n    void clear(); void assign(std::vector<T> items);\n    Subscription add_listener(std::function<void(const ListChange&)> listener);\n};\nnamespace etchio::raii { PixelBuffer, Context, Memory } /* <etchio_owned.hpp> */',
              description: {
                es: 'ObservableList emite cambios tipados (Inserted, Removed, Replaced, Reset) sin lanzar excepciones (errores de índice retornan false). <etchio_owned.hpp> agrega manejadores move-only para Etc_pixels_alloc/image_decode/window_capture (PixelBuffer), EtcContext* (Context) y Etc_memory_alloc/file_read (Memory).',
                en: 'ObservableList emits granular ListChange events cleanly without exceptions. <etchio_owned.hpp> delivers move-only RAII guards for PixelBuffer, Context, and Etchio TLSF Memory blocks.',
              },
            },
          ],
        },
        {
          type: 'apiList',
          id: 'api-etchio-xml',
          title: {
            es: 'Motor XML, tags personalizados, expresiones y recarga en vivo (etchio_xml.h)',
            en: 'XML engine, custom tags, expressions & live reload (etchio_xml.h)',
          },
          entries: [
            {
              signature: 'EtcId Etc_window_create_from_xml[_file](...);\nEtcId Etc_widget_create_from_xml[_file](...);\nvoid Etc_xml_set_live_reload(int enabled);\nvoid Etc_xml_set_reload_callback(EtcXmlReloadCallback cb, void* u);\nint Etc_xml_check_files(void);',
              description: {
                es: 'Carga ventanas/subárboles desde texto o archivo. Con archivos, live reload monitorea (5 veces/s, desactivable con ETC_LIVE_RELOAD=0): al guardar cambios en el XML, los archivos <Include> o temas, conserva los widgets existentes (handles, scroll, texto editado y callbacks), parchea atributos modificados y deja intacta la UI si el XML tiene un error sintáctico.',
                en: 'Loads windows/trees from memory or disk. File-loaded trees support live reload (checked 5x/sec unless ETC_LIVE_RELOAD=0), preserving existing widget handles, scroll positions, typed text, and callbacks while patching changed attributes atomically.',
              },
            },
            {
              signature: '<Widget Name="Card" Title="Default"> ... {Title} <Children/> </Widget>\n/* Flujo XML: If="{Count < 3}", <Repeat Count="3" Var="i">, <ForEach Items="a|b" Var="x">, <Include Source="..."/> */\nint Etc_xml_register_tag(const char* tag, EtcXmlTagCreateCallback create, EtcXmlTagAttributeCallback attr, void* u);',
              description: {
                es: 'Permite declarar componentes reutilizables directo en XML (con parámetros por defecto, expresiones aritméticas/ternarias/texto {...}, interpolación de hijos nombrados Into="x", bucles Repeat/ForEach y condicionales If), o registrar widgets C personalizados mediante Etc_xml_register_tag() (hasta 64 tags custom, el mismo mecanismo que registra <WebView>).',
                en: 'Declare reusable parameterized XML components with expressions {...}, named slots <Children Name="x"/> + Into="x", <Repeat>, <ForEach>, If="", and <Include>, or register custom C widgets via Etc_xml_register_tag().',
              },
            },
            {
              signature: 'EtcId Etc_xml_document_parse / _load / _create / _save / _to_string(...);\nEtcId Etc_xml_node_add_child / _set_attribute / _move / _duplicate / _get_widget(...);\nEtcId Etc_widget_get_xml_node(EtcId widget);\nint Etc_xml_get_tag_count(void);\nint Etc_xml_get_attribute_info(const char* tag, int index, EtcXmlAttributeInfo* info);',
              badge: { es: 'Tooling / Designer', en: 'Tooling / Designer' },
              description: {
                es: 'Expone el árbol DOM XML editable bidireccionalmente y metadatos de esquema (cada tag y los tipos exactos de todos sus atributos). El IDE visual etchio_designer se construye sobre esta misma API.',
                en: 'Provides an editable bidirectional XML node DOM plus schema reflection over every supported tag and attribute type—used directly by etchio_designer.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'themes-a11y-i18n',
      title: {
        es: 'Temas, Materiales, Internacionalización y Accesibilidad',
        en: 'Themes, Materials, i18n & Accessibility',
      },
      lead: {
        es: 'Cascada de estilos en 3 niveles (widget -> style -> theme), vidrio refractivo en GPU, tablas CSV traducibles con RTL automático y lectores de pantalla nativos en Windows, macOS y Linux.',
        en: '3-tier style cascade (widget -> style -> theme), GPU refractive glass materials, hot-reloaded CSV translations with auto-RTL, and native screen readers.',
      },
      blocks: [
        {
          type: 'apiList',
          id: 'api-etchio-themes-i18n-a11y',
          title: {
            es: 'Estilos, Traducciones (etchio_locale.h) y Accesibilidad (etchio_accessibility.h)',
            en: 'Themes (etchio_style.h), Translations (etchio_locale.h) & Accessibility',
          },
          entries: [
            {
              signature: 'void Etc_theme_apply(EtcTheme theme); /* DARK, LIGHT, GLASS_DARK, GLASS_LIGHT, HIGH_CONTRAST_* */\nvoid Etc_theme_set_accent(float r, float g, float b);\nvoid Etc_theme_set_material(EtcMaterial mat); /* SOLID, GLASS, FROSTED_GLASS, TINTED_GLASS */\nvoid Etc_theme_set_style_color / _metric / _material(const char* widget, const char* style_class, ...);\nconst char* Etc_theme_load(const char* path); int Etc_theme_use(const char* name);\nint Etc_widget_set_theme(EtcId widget, const char* name);',
              description: {
                es: 'Cada color o métrica se resuelve en orden: (1) atributo/override del propio widget, (2) estilos por Tipo+Clase, luego solo Clase, luego solo Tipo, (3) el tema del widget/ancestro (puede asignarse un tema distinto solo a una barra lateral o tarjeta).',
                en: 'Resolves every color/metric in priority order: (1) per-widget override, (2) Type+Class, Class-only, or Type-only style rules, (3) nearest scoped ancestor/application theme.',
              },
            },
            {
              signature: 'int Etc_locale_load_csv(const char* path);\nint Etc_locale_set_language(const char* code);\nconst char* Etc_tr(const char* key);\nconst char* Etc_tr_format(const char* key, const char* const* args, int arg_count);\nconst char* Etc_tr_plural(const char* key, int count); /* usa .one / .other */\nint Etc_locale_is_rtl(void); /* activa layout espejo para ar, he, fa, ur */',
              description: {
                es: 'Carga CSVs de traducciones con recarga en vivo. En XML cualquier atributo que inicie con @ (@menu.file) actualiza el texto automáticamente al llamar a Etc_locale_set_language() y gira toda la ventana a diseño derecha-a-izquierda si el idioma es RTL.',
                en: 'Loads live-reloaded CSV string tables with positional formatting and plural forms (.one/.other). In XML, attributes prefixed with @ update automatically when Etc_locale_set_language() changes, including automatic RTL layout mirroring.',
              },
            },
            {
              signature: 'void Etc_accessibility_follow_system(void);\nvoid Etc_accessibility_set_text_scale / _set_high_contrast / _set_reduce_motion / _set_color_filter(...);\nvoid Etc_accessibility_announce(const char* text, int assertive);\nvoid Etc_widget_set_accessible_name / _description / _role / _hidden / _labelled_by(...);',
              badge: { es: 'UIA · NSAccessibility · AT-SPI', en: 'UIA · NSAccessibility · AT-SPI' },
              description: {
                es: 'Expone el árbol automáticamente a Narrator/NVDA/JAWS (UI Automation), VoiceOver (NSAccessibility) y Orca (AT-SPI), añadiendo escala tipográfica (0.5..4), alto contraste, reduced motion y 9 filtros de corrección/simulación para daltonismo (protanopia, deuteranopia, tritanopia, escala de grises, inversión).',
                en: 'Automatically bridges UI Automation (Windows), NSAccessibility (macOS), and AT-SPI (Linux), plus text scaling (0.5–4x), high contrast, reduced motion, and 9 color-vision deficiency correction/simulation filters.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'bindings-and-backends',
      title: {
        es: 'Bindings Multilenguaje, Modo Host y Backends Custom',
        en: '8-Language Bindings, Host Mode & Custom Backends',
      },
      lead: {
        es: 'Generados automáticamente desde include/etchio/*.h mediante python3 tools/bindgen/bindgen.py (verificado en CI con bindings_up_to_date) para mantener paridad de API.',
        en: 'Generated automatically from include/etchio/*.h via python3 tools/bindgen/bindgen.py and verified up-to-date in CTest.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'etchio-bindings-table',
            caption: {
              es: 'Todos los bindings generados en bindings/ (probados en CI ejecutando --test headless)',
              en: 'All bindings under bindings/ (verified in CI via headless --test runs)',
            },
            headers: [
              { es: 'Lenguaje', en: 'Language' },
              { es: 'Artefacto / Paquete', en: 'Files / Registry package' },
              { es: 'Notas de enlace y ejecución', en: 'Linking & runtime details' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'C++ (C++11+)',
                  'bindings/cpp/etchio.hpp + etchio_owned.hpp',
                  {
                    es: 'Enlaza estático o compartido como C. Añade clases por handle, Owned<T>, lambdas en Registry, CStr, Application, Property<T> y ObservableList<T>.',
                    en: 'Links static or shared like C. Adds handle classes, Owned<T>, RAII lambdas, CStr, Application, Property<T>, ObservableList<T>.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Python (3.7+)',
                  'pip install etchio-gui | bindings/python/etchio.py',
                  {
                    es: 'Un solo módulo ctypes sin dependencias; acepta funciones Python como callbacks o ETC_LIBRARY=/ruta/libetchio.so.',
                    en: 'Zero-dependency ctypes module (package bundles shared lib or obeys ETC_LIBRARY env var).',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Rust',
                  'etchio-gui = "0.1" | bindings/rust/',
                  {
                    es: 'Expone etchio::sys + helpers &str, cstr y action_bind. Enlace dinámico con ETC_LIB_DIR o estático con ETC_STATIC=1.',
                    en: 'Exposes etchio::sys plus safe &str / action_bind helpers. Dynamic via ETC_LIB_DIR or static via ETC_STATIC=1.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'C# (.NET)',
                  'dotnet add package Etchio.Gui | bindings/csharp/Etchio.cs',
                  {
                    es: 'Declaraciones P/Invoke, delegados y structs en Etchio.R. Prueba automática en Windows, macOS y Linux.',
                    en: 'P/Invoke bindings (Etchio.R.*), delegates, and structs verified across Windows, macOS, and Linux.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Go (cgo)',
                  'bindings/go/ (package etchio)',
                  {
                    es: '417 funciones tipadas + ActionBind/ErrorSetCallback/TimerStart. Requiere CGO_CFLAGS/LDFLAGS y runtime.LockOSThread() en main.',
                    en: '417 Go-wrapped functions plus ActionBind/ErrorSetCallback/TimerStart. Requires cgo flags and runtime.LockOSThread() at startup.',
                  },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Zig & LuaJIT',
                  'bindings/zig/etchio.zig | luarocks install etchio-gui',
                  {
                    es: 'Zig soporta tanto etchio.zig como @cImport(@cInclude("Etchio.h")); LuaJIT usa FFI directo cargando la librería compartida.',
                    en: 'Zig supports both etchio.zig and direct @cImport; LuaJIT uses native FFI against the shared library.',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'apiList',
          id: 'api-etchio-host-backend',
          title: {
            es: 'Incrustación Host (sin ventanas OS) y Escritura de Backends (etchio_host.h / etchio_backend.h)',
            en: 'Host Platform Embedding & Custom Rendering Backends',
          },
          entries: [
            {
              signature: 'void Etc_host_platform_register(const EtcHostPlatformDesc* desc);\nvoid Etc_host_window_set_size(EtcId win, int width, int height, float scale);\nvoid Etc_host_inject_mouse_move / _mouse_button / _mouse_wheel / _key / _text / _focus / _close(...);',
              description: {
                es: 'Para aplicaciones con su propia ventana/bucle (por ejemplo un visor o motor de juegos): Etchio no abre ventanas del SO y solicita cursor, portapapeles y wake() mediante EtcHostPlatformDesc mientras la app alimenta redimensionado e input.',
                en: 'Embeds Etchio inside an application-owned OS window/loop: Etchio skips creating OS windows and delegates cursor, clipboard, and frame wakeups through EtcHostPlatformDesc.',
              },
            },
            {
              signature: 'typedef struct EtcBackend { void* self; const EtcBackendOps* ops; EtcUint caps; const char* name; } EtcBackend;\nvoid Etc_backend_device_lost(EtcContext* ctx, EtcBackend* backend);\nEtcId Etc_vulkan_texture_create_from_image_view(uint64_t image_view, uint64_t sampler, int w, int h);',
              description: {
                es: 'Cada primitiva UI (RECT, GLYPH, SHADOW, LINE, TRIANGLE, GLASS, BLUR, CURVE, SHADER) se envía como una lista plana instanciada. Un backend propio (OpenGL, Direct3D, Metal) implementa 12 operaciones en EtcBackendOps (verificadas con abi_size / ETC_BACKEND_ABI_VERSION) y declara capacidades ETC_CAP_*; si el GPU cae, reporta Etc_backend_device_lost() desde cualquier hilo para recuperación automática.',
                en: 'Etchio flattens the widget tree into SDF instanced primitives (RECT, GLYPH, SHADOW, LINE, TRIANGLE, GLASS, BLUR, CURVE, SHADER). Custom backends (OpenGL, D3D, Metal) implement 12 EtcBackendOps entry points checked by ABI size/version and may signal Etc_backend_device_lost() from any thread.',
              },
            },
          ],
        },
      ],
    },
  ],
};
