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
    es: 'Librería GUI multihilo en C11 con capa moderna en C++, renderizado Vulkan/Software/Null, XML declarativo con live-reload y bindings para 8 lenguajes.',
    en: 'Multithreaded C11 GUI library with a modern C++ layer, Vulkan/Software/Null rendering, live-reloaded XML UI, and bindings for 8 languages.',
  },
  summary: {
    es: 'Construida para editores, herramientas técnicas y aplicaciones embebidas. Combina ventanas nativas (Win32, X11, Cocoa), layout tipo Slate en dos pasadas, materiales de vidrio y desenfoque, editor de texto con resaltado, gráfica de nodos, línea de tiempo y modo headless para pruebas automatizadas.',
    en: 'Built for editors, developer tools, and embedded viewports. Pairs native windows (Win32, X11, Cocoa) with two-pass Slate layout, glass/blur materials, a syntax-aware text editor, node graph, timeline, and a headless mode for automated UI testing.',
  },
  requirements: [
    {
      es: 'CMake 3.16+ y un compilador C11 (MSVC / Visual Studio 2022, MinGW-w64 GCC, GCC/Clang en Linux o Xcode en macOS).',
      en: 'CMake 3.16+ and a C11 compiler (MSVC / Visual Studio 2022, MinGW-w64 GCC, GCC/Clang on Linux, or Xcode on macOS).',
    },
    {
      es: 'Linux requiere cabeceras de desarrollo X11 (libx11-dev); macOS usa MoltenVK para Vulkan; las cabeceras de Vulkan se descargan si no hay SDK.',
      en: 'Linux requires X11 dev headers (libx11-dev); macOS runs Vulkan via MoltenVK; Khronos Vulkan headers are fetched automatically if no SDK is installed.',
    },
    {
      es: 'Capa C++ (<etchio.hpp> y <etchio_owned.hpp>) compatible desde C++11/C++17 sobre la misma librería C (<Etchio.h>).',
      en: 'C++ layer (<etchio.hpp> and <etchio_owned.hpp>) compatible with C++11/C++17 on top of the same C11 library (<Etchio.h>).',
    },
  ],
  sections: [
    {
      id: 'building-integration',
      title: { es: 'Compilación e integración CMake', en: 'Building & CMake integration' },
      lead: {
        es: 'Etchio se integra como paquete CMake (etchio::etchio), subdirectorio con add_subdirectory(etchio) o mediante pkg-config (etchio.pc).',
        en: 'Consume Etchio as an installed CMake package (etchio::etchio), via add_subdirectory(etchio), or through pkg-config (etchio.pc).',
      },
      blocks: [
        {
          type: 'callout',
          kind: 'warning',
          title: { es: 'Desarrollo activo y repositorio privado', en: 'Active development & private repository' },
          text: {
            es: 'Etchio GUI (v0.2.0, Apache-2.0) se encuentra en desarrollo activo y su repositorio permanece privado mientras se estabilizan el backend software y el empaquetado. Las firmas y ejemplos mostrados aquí provienen directamente de sus cabeceras y suite de pruebas.',
            en: 'Etchio GUI (v0.2.0, Apache-2.0) is in active development and its repository is currently private while the software backend and packaging stabilize. Every API signature and example below comes directly from its headers and test suite.',
          },
        },
        {
          type: 'tabs',
          id: 'etchio-build-tabs',
          ariaLabel: { es: 'Guías de compilación por plataforma', en: 'Platform build guides' },
          tabs: [
            {
              id: 'win-vs',
              label: { es: 'Windows (VS / MinGW)', en: 'Windows (VS / MinGW)' },
              lang: 'bash',
              filename: 'PowerShell / MSYS2',
              code: `# Visual Studio 2022 (o usa generate-cmake.bat / build.bat)
cmake -S . -B build
cmake --build build --config Release --parallel
ctest --test-dir build -C Release --output-on-failure
cmake --install build --config Release --prefix install

# MSYS2 MINGW64 + Ninja
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
cmake --install build --prefix install`,
            },
            {
              id: 'linux-mac',
              label: { es: 'Linux / macOS', en: 'Linux / macOS' },
              lang: 'bash',
              filename: 'Shell',
              code: `# Debian / Ubuntu: sudo apt install build-essential cmake git libx11-dev ninja-build
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
ctest --test-dir build --output-on-failure
cmake --install build --prefix install

# En macOS, instala MoltenVK (brew install molten-vk) o Vulkan SDK`,
            },
            {
              id: 'cmake-use',
              label: { es: 'CMakeLists.txt', en: 'CMakeLists.txt' },
              lang: 'cmake',
              filename: 'CMakeLists.txt',
              code: `# Opción 1: desde carpeta instalada (-DCMAKE_PREFIX_PATH=<ruta-a-install>)
find_package(etchio REQUIRED)
target_link_libraries(app PRIVATE etchio::etchio)

# Opción 2: embebido como subdirectorio
# add_subdirectory(etchio)
# target_link_libraries(app PRIVATE etchio::etchio)`,
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'etchio-cmake-options',
            caption: { es: 'Opciones principales de CMake', en: 'Core CMake build options' },
            headers: [
              { es: 'Opción', en: 'Option' },
              { es: 'Por defecto', en: 'Default' },
              { es: 'Descripción', en: 'Description' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'ETC_BUILD_SHARED',
                  'OFF',
                  { es: 'Compila librería compartida (etchio.dll / libetchio.so / .dylib) en lugar de estática.', en: 'Builds a shared library instead of a static one.' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_BACKEND_VULKAN',
                  'ON',
                  { es: 'Con OFF compila sin código GPU (ideal para backend software/headless).', en: 'Set OFF to build without GPU code (software/headless targets).' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_PLATFORM',
                  'auto',
                  { es: 'Selecciona win32, x11, cocoa o null.', en: 'Targets win32, x11, cocoa, or null.' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_BUILD_TOOLS',
                  'ON (top-level)',
                  { es: 'Incluye el IDE visual oficial etchio_designer.', en: 'Builds the official etchio_designer visual IDE.' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_BUILD_WEB',
                  'ON',
                  { es: 'Compila <etchio_web.h> (<WebView>) en la misma librería.', en: 'Includes <etchio_web.h> (<WebView>) in the library.' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'ETC_SANITIZE',
                  'OFF',
                  { es: 'Activa AddressSanitizer + UBSan para pruebas y CI.', en: 'Enables AddressSanitizer + UBSan checks.' },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'quick-start',
      title: { es: 'Inicio rápido: API en C11 y capa C++', en: 'Quick start: C11 API & modern C++ layer' },
      lead: {
        es: 'Usa la API C estable (<Etchio.h>) o los wrappers idiomáticos de C++ (<etchio.hpp> + <etchio_owned.hpp>) con lambdas liberadas automáticamente junto a su widget.',
        en: 'Use the stable C11 API (<Etchio.h>) or the ergonomic C++ layer (<etchio.hpp> + <etchio_owned.hpp>) with lambdas released automatically when their widget is destroyed.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'etchio-quickstart-tabs',
          ariaLabel: { es: 'Ejemplos de inicio en C y C++', en: 'C and C++ quick start examples' },
          tabs: [
            {
              id: 'c11',
              label: { es: 'C11 (<Etchio.h>)', en: 'C11 (<Etchio.h>)' },
              lang: 'c',
              filename: 'hello.c',
              code: `#include <Etchio.h>

static void on_clicked(EtcId button, void* user) {
    (void)button;
    (void)user;
    Etc_quit(0);
}

int main(void) {
    Etc_init(ETC_BACKEND_VULKAN);

    EtcId window = Etc_window_create("Hello", 420, 220, ETC_WINDOW_DEFAULT);
    EtcId box = Etc_widget_create(ETC_WIDGET_VBOX);
    Etc_panel_set_spacing(box, 12);
    Etc_slot_set_halign(box, ETC_HALIGN_CENTER);
    Etc_slot_set_valign(box, ETC_VALIGN_CENTER);
    Etc_window_set_content(window, box);

    Etc_widget_add_child(box, Etc_label_create("Hello from Etchio"));
    EtcId button = Etc_widget_add_child(box, Etc_button_create("Quit"));
    Etc_button_set_clicked_callback(button, on_clicked, NULL);

    while (Etc_wait_frame(-1.0)) {}
    Etc_shutdown();
    return 0;
}`,
            },
            {
              id: 'cpp',
              label: { es: 'C++ (<etchio.hpp>)', en: 'C++ (<etchio.hpp>)' },
              lang: 'cpp',
              filename: 'hello.cpp',
              caption: {
                es: 'Includes <etchio_owned.hpp> añaden wrappers RAII move-only: etchio::raii::Memory, PixelBuffer y Context.',
                en: 'Include <etchio_owned.hpp> for move-only RAII wrappers: etchio::raii::Memory, PixelBuffer, and Context.',
              },
              code: `#include <etchio.hpp>
#include <string>

int main() {
    EtcInitDesc desc{};
    desc.backend = ETC_BACKEND_VULKAN;
    desc.app_name = "Etchio from C++";
    if (!etchio::init_ex(&desc)) return 1;

    std::string greeted;
    auto window = etchio::Window::create("Etchio from C++", 360, 200, ETC_WINDOW_DEFAULT);
    auto box = etchio::Panel(etchio::Widget::create(ETC_WIDGET_VBOX));
    box.set_spacing(10.0f);
    box.slot_set_padding(16.0f, 16.0f, 16.0f, 16.0f);

    auto title = etchio::Label::create("Hello from C++");
    auto name = etchio::TextInput::create();
    name.set_placeholder("Your name");

    auto greet = etchio::Button::create("Greet");
    greet.set_style(ETC_BUTTON_PRIMARY);
    greet.set_clicked_callback([&](EtcId) {
        greeted = std::string("Hello, ") + name.get_text() + "!";
        title.set_text(greeted.c_str());
    });

    box.add_child(title);
    box.add_child(name);
    box.add_child(greet);
    window.set_content(box);

    etchio::action_bind("quit", [](EtcId, const char*) { etchio::quit(0); });
    window.register_shortcut(ETC_KEY_ESCAPE, 0, "quit");

    while (etchio::wait_frame(-1.0)) {}
    etchio::shutdown();
    return 0;
}`,
            },
          ],
        },
      ],
    },
    {
      id: 'declarative-xml',
      title: { es: 'Interfaces declarativas en XML y recarga en vivo', en: 'Declarative XML & live reload' },
      lead: {
        es: 'Describe ventanas, atajos, docks, componentes reutilizables (<Widget>) y nodos en XML. Guardar el archivo actualiza la ventana en ejecución conservando el estado de los widgets.',
        en: 'Describe windows, shortcuts, docks, reusable components (<Widget>), and node graphs in XML. Saving the file updates the running window while preserving widget state.',
      },
      blocks: [
        {
          type: 'tabs',
          id: 'etchio-xml-tabs',
          ariaLabel: { es: 'Ejemplos de XML declarativo en Etchio', en: 'Etchio declarative XML examples' },
          tabs: [
            {
              id: 'window-xml',
              label: { es: 'Ventana + acciones', en: 'Window + actions' },
              lang: 'xml',
              filename: 'editor.xml',
              code: `<Window Title="Tool" Width="800" Height="500">
    <Shortcut Keys="Ctrl+S" Action="file.save"/>
    <VBox Spacing="8" Slot.Padding="12">
        <Label TextSize="18">Settings</Label>
        <HBox Spacing="8">
            <TextInput Name="path" Placeholder="Folder..." Slot.Fill="1"/>
            <Button Text="Save" Style="Primary" OnClicked="file.save"/>
        </HBox>
        <ListView Name="files" Slot.Fill="1"/>
    </VBox>
</Window>`,
            },
            {
              id: 'custom-widget',
              label: { es: 'Componentes <Widget>', en: 'Custom <Widget> tags' },
              lang: 'xml',
              filename: 'components.xml',
              code: `<Widget Name="Field" Label="Name" Hint="" Wide="false">
    <HBox Spacing="8">
        <Label Text="{Label}:" Width="{Wide ? 140 : 90}"/>
        <TextInput Placeholder="{Hint}" Slot.Fill="1"/>
        <Children/>
    </HBox>
</Widget>

<Field Label="Email" Hint="you@example.com" Name="email"/>
<Field Label="Password" Wide="true"><Button Text="Show"/></Field>`,
            },
            {
              id: 'node-timeline',
              label: { es: 'NodeGraph & Timeline', en: 'NodeGraph & Timeline' },
              lang: 'xml',
              filename: 'studio.xml',
              code: `<VBox Spacing="12">
    <NodeGraph Name="graph" Slot.Fill="1">
        <Type Name="number" Color="#64D2FF"/>
        <Node Name="noise" Title="Noise" X="40" Y="60" Color="#FF9F0A">
            <Output Name="value" Label="Value" Type="number"/>
            <Slider Value="0.4" Width="150"/>
        </Node>
        <Node Name="blend" Title="Blend" X="320" Y="90">
            <Input Name="a" Label="A" Type="number"/>
        </Node>
        <Link From="noise.value" To="blend.a"/>
    </NodeGraph>

    <Timeline Duration="12" FrameRate="24" Height="160">
        <Track Name="Camera" Color="#0A84FF">
            <Clip Start="0" Length="3.5" Label="Wide shot"/>
            <Key Time="6"/>
        </Track>
        <Marker Time="4" Label="Intro"/>
    </Timeline>
</VBox>`,
            },
          ],
        },
        {
          type: 'code',
          lang: 'c',
          filename: 'load_xml.c',
          code: `EtcId window = Etc_window_create_from_xml_file("editor.xml");
EtcId path_input = Etc_widget_find(window, "path");
Etc_action_bind("file.save", on_save, NULL);

/* Desactiva live-reload en producción si lo deseas (o usa ETC_LIVE_RELOAD=0) */
Etc_xml_set_live_reload(ETC_FALSE);`,
        },
      ],
    },
    {
      id: 'layout-loop-testing',
      title: { es: 'Layout Slate, bucle principal y pruebas headless', en: 'Slate layout, main loop & headless testing' },
      lead: {
        es: 'Tu aplicación controla el bucle de fotogramas y puede probar la interfaz sin GPU ni sistema de ventanas inyectando eventos.',
        en: 'Your application owns the frame loop and can test widgets headlessly without a GPU or window system via input injection.',
      },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'etchio-slots',
            caption: { es: 'Atributos de slot más usados (estilo Slate)', en: 'Common Slate slot attributes' },
            headers: [
              { es: 'Atributo XML / C', en: 'XML / C attribute' },
              { es: 'Paneles compatibles', en: 'Used by' },
              { es: 'Efecto', en: 'Effect' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'Slot.Fill / Etc_slot_set_fill',
                  'VBox, HBox, Splitter',
                  { es: 'Proporción del espacio libre a lo largo del eje del panel.', en: 'Share of remaining space along the panel axis.' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Slot.HAlign, Slot.VAlign',
                  'VBox, HBox, Grid, Overlay, Border',
                  { es: 'Fill, Left/Center/Right o Top/Center/Bottom.', en: 'Fill, Left/Center/Right, or Top/Center/Bottom.' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Slot.Padding',
                  { es: 'Todos los paneles y <Window>', en: 'All panels & <Window>' },
                  { es: 'Margen exterior alrededor del hijo (1, 2 o 4 valores).', en: 'Margin around the child (1, 2, or 4 values).' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Slot.Column, Slot.Row',
                  'Grid, UniformGrid',
                  { es: 'Celda base (índice desde 0) y ColumnSpan/RowSpan.', en: 'Zero-based cell coordinates plus ColumnSpan/RowSpan.' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'Slot.Dock, Slot.DockTo, Slot.DockSize',
                  'DockArea',
                  { es: 'Acopla paneles a Left/Right/Top/Bottom/Tab con arrastre y desgarre.', en: 'Docks panels to Left/Right/Top/Bottom/Tab with tear-off support.' },
                ],
              },
            ],
          },
        },
        {
          type: 'code',
          lang: 'cpp',
          filename: 'headless_test_snippet.cpp',
          code: `// Bucle de herramienta (duerme hasta que hay eventos, timers o animaciones):
// while (etchio::wait_frame(-1.0)) {}

// Bucle de motor o juego (dibuja cada frame sin esperar):
// while (etchio::draw_frame()) { update_and_render(); }

// Prueba automatizada sin ventana ni GPU (desde bindings/cpp/example.cpp):
EtcInitDesc test_desc{};
test_desc.backend = ETC_BACKEND_NULL;
test_desc.headless = true;
etchio::init_ex(&test_desc);

// ... crear ventana y widgets ...
etchio::draw_frame();
float x, y, width, height;
greet.get_rect(&x, &y, &width, &height);
window.inject_mouse_move(x + width / 2, y + height / 2);
window.inject_mouse_button(ETC_MOUSE_LEFT, ETC_TRUE);
window.inject_mouse_button(ETC_MOUSE_LEFT, ETC_FALSE);`,
        },
      ],
    },
    {
      id: 'themes-materials',
      title: { es: 'Temas, estilos y materiales (Glass / Blur)', en: 'Themes, styles & glass materials' },
      lead: {
        es: 'Cuatro temas integrados (Dark, Light, GlassDark, GlassLight), archivos de tema en XML con recarga en vivo y materiales Solid, Glass, FrostedGlass y TintedGlass.',
        en: 'Four built-in themes (Dark, Light, GlassDark, GlassLight), live-reloaded XML theme files, and Solid, Glass, FrostedGlass, and TintedGlass materials.',
      },
      blocks: [
        {
          type: 'code',
          lang: 'xml',
          filename: 'themes/ocean.xml',
          code: `<Theme Name="Ocean" Base="Dark" Accent="#22D3EE" CornerRadius="10">
    <Colors Window="#0B1220" Panel="#111A2C" Text="#DCE7F5" Separator="#FFFFFF1A"/>
    <Metrics ControlHeight="32" Spacing="8"/>
    <Glass Frost="0.8" Refraction="1.2" Saturation="1.1" Rim="1" Shadow="1"/>
    <Syntax Keyword="#7DD3FC" String="#86EFAC" Comment="#64748B" Heading="#22D3EE"/>

    <Style Widget="Button" CornerRadius="16"/>
    <Style Class="danger" Accent="#FB7185" AccentHovered="#FDA4AF" AccentPressed="#E11D48"/>
    <Style Class="card" Panel="#1B2742" CornerRadius="18" Material="Solid"/>
</Theme>`,
        },
        {
          type: 'code',
          lang: 'c',
          filename: 'themes.c',
          code: `Etc_theme_apply(ETC_THEME_GLASS_DARK);
Etc_theme_set_material(ETC_MATERIAL_FROSTED_GLASS);
Etc_widget_set_material(panel, ETC_MATERIAL_GLASS);

/* O cargar un archivo de tema personalizado con hot-reload */
Etc_theme_load("themes/ocean.xml");
Etc_theme_use("Ocean");`,
        },
      ],
    },
    {
      id: 'backends-bindings',
      title: { es: 'Backends de renderizado y bindings en 8 lenguajes', en: 'Render backends & 8-language bindings' },
      blocks: [
        {
          type: 'table',
          table: {
            id: 'etchio-backends',
            caption: { es: 'Backends incluidos en Etchio', en: 'Built-in Etchio backends' },
            headers: [
              { es: 'Nombre / Enum', en: 'Name / Enum' },
              { es: 'Propósito', en: 'Purpose' },
            ],
            rows: [
              {
                monoFirst: true,
                cells: [
                  'vulkan / ETC_BACKEND_VULKAN',
                  { es: 'Renderizado GPU con glass y shaders SPIR-V (por defecto cuando está compilado).', en: 'GPU rendering with glass and SPIR-V shaders (default when built).' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'software / ETC_BACKEND_SOFTWARE',
                  { es: 'Renderizado CPU a buffers RGBA8 sin GPU (VMs, RDP, CI, Linux embebido).', en: 'CPU rendering into RGBA8 buffers with no GPU (VMs, RDP, CI, embedded Linux).' },
                ],
              },
              {
                monoFirst: true,
                cells: [
                  'null / ETC_BACKEND_NULL',
                  { es: 'No dibuja píxeles; usado para pruebas automatizadas headless.', en: 'Draws nothing; used for headless automated tests.' },
                ],
              },
            ],
          },
        },
        {
          type: 'table',
          table: {
            id: 'etchio-bindings',
            caption: { es: 'Bindings generados desde Etchio.h (bindings/)', en: 'Language bindings generated from Etchio.h (bindings/)' },
            headers: [
              { es: 'Lenguaje', en: 'Language' },
              { es: 'Cargar XML', en: 'Load XML' },
              { es: 'Enlazar acción', en: 'Bind action' },
            ],
            rows: [
              { monoFirst: true, cells: ['C / C++', 'Etc_window_create_from_xml_file("main.xml")', 'Etc_action_bind("hello.clicked", f, NULL)'] },
              { monoFirst: true, cells: ['Rust', 'Etc_window_create_from_xml_file(...) / window_from_xml(text)', 'action_bind("hello.clicked", closure)'] },
              { monoFirst: true, cells: ['Python (ctypes)', 'r.Etc_window_create_from_xml_file("main.xml")', 'r.Etc_action_bind("hello.clicked", f)'] },
              { monoFirst: true, cells: ['Go (cgo)', 'etchio.WindowCreateFromXmlFile("main.xml")', 'etchio.ActionBind("hello.clicked", f)'] },
              { monoFirst: true, cells: ['C# (P/Invoke)', 'R.Etc_window_create_from_xml_file("main.xml")', 'R.Etc_action_bind("hello.clicked", ...)'] },
              { monoFirst: true, cells: ['Zig / LuaJIT', 'r.Etc_window_create_from_xml_file("main.xml")', 'r.Etc_action_bind("hello.clicked", ...)'] },
            ],
          },
        },
      ],
    },
    {
      id: 'errors-conventions',
      title: { es: 'Handles generacionales, errores y convenciones', en: 'Generational handles, errors & naming' },
      blocks: [
        {
          type: 'code',
          lang: 'c',
          filename: 'errors_and_gpu_reset.c',
          code: `static void on_error(EtcError code, EtcSeverity severity, const char* detail) {
    (void)severity;
    fprintf(stderr, "%s: %s\\n", Etc_error_to_string(code), detail);
}

Etc_error_set_callback(on_error);
/* Recuperación ante reinicio de driver GPU (device lost): */
Etc_set_device_reset_callback(on_gpu_reset, user_data);`,
        },
        {
          type: 'list',
          items: [
            {
              es: 'Todo objeto es un EtcId opaco con generación: usar un widget eliminado se detecta y reporta en lugar de provocar un crash.',
              en: 'Every object is an opaque generational EtcId handle: using a deleted widget is detected and reported instead of crashing.',
            },
            {
              es: 'Convenciones: funciones de objeto Etc_<objeto>_<acción>, globales Etc_<acción>, tipos Etc<Nombre> y constantes ETC_<NOMBRE>.',
              en: 'Naming conventions: object calls use Etc_<object>_<action>, library calls Etc_<action>, types Etc<Name>, and constants ETC_<NAME>.',
            },
          ],
        },
      ],
    },
  ],
};
