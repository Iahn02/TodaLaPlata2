# Estructura del Codebase

**Fecha de Análisis:** 2026-04-05

## Layout de Directorios

```
TodaLaPlata2/
├── src/                           # Código fuente principal
│   ├── main.jsx                   # Punto de entrada raíz de React
│   ├── App.jsx                    # Configuración del router y definición de rutas
│   ├── index.css                  # Estilos globales, Tailwind, utilidades personalizadas
│   ├── App.css                    # (Vacío, no usado)
│   ├── components/                # Componentes React reutilizables
│   │   ├── Layout.jsx             # Layout de navegación (sidebar + nav inferior)
│   │   └── ui/                    # Librería de componentes UI estilo Shadcn
│   │       ├── badge.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── dialog.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       └── select.jsx
│   ├── pages/                     # Componentes de página por ruta
│   │   ├── Dashboard.jsx          # Vista general principal (saldo, gráficos, txns recientes)
│   │   ├── Transactions.jsx       # Gestión de transacciones (CRUD, filtro, búsqueda)
│   │   └── Accounts.jsx           # Lista de cuentas y estadísticas
│   ├── store/                     # Gestión de estado Zustand
│   │   └── useFinanceStore.js     # Datos financieros centrales y operaciones
│   ├── lib/                       # Utilidades e integraciones
│   │   ├── utils.js               # Helper cn() para nombres de clases
│   │   └── supabase/
│   │       └── client.js          # Inicialización del cliente Supabase
│   └── assets/                    # Imágenes y activos estáticos
│       └── react.svg
├── public/                        # Archivos estáticos servidos tal cual
├── index.html                     # Punto de entrada HTML
├── package.json                   # Dependencias y scripts
├── package-lock.json              # Versiones de dependencias bloqueadas
├── vite.config.js                 # Config de build Vite (plugin React + PWA)
├── jsconfig.json                  # Alias de rutas (@/* → src/*)
├── tailwind.config.js             # Configuración de Tailwind CSS
├── postcss.config.js              # Plugins PostCSS para Tailwind
├── eslint.config.js               # Reglas ESLint
├── components.json                # Config Shadcn UI
├── .env.example                   # Variables de entorno de ejemplo
├── .env.local                     # Variables de entorno (ignorado por git)
├── .gitignore                     # Reglas de ignore de Git
└── README.md                      # Documentación del proyecto
```

## Propósitos de Directorios

**src:**
- Propósito: Todo el código fuente de la aplicación
- Contiene: Componentes React, páginas, gestión de estado, utilidades, estilos
- Archivos clave: main.jsx (entrada), App.jsx (router), index.css (globales)

**src/components:**
- Propósito: Componentes UI reutilizables y layout
- Contiene: Wrapper de layout, librería de componentes UI
- Archivos clave: Layout.jsx (estructura de navegación)

**src/components/ui:**
- Propósito: Componentes UI primitivos estilo Shadcn
- Contiene: Button, Input, Card, Dialog, Label, Select, Badge
- Patrón: Componentes de función con props (className, variant, size, etc.)

**src/pages:**
- Propósito: Componentes de página que mapean a rutas
- Contiene: Dashboard, Transactions, Accounts
- Patrón: Obtiene datos en el mount, computa datos de visualización, renderiza UI formateada

**src/store:**
- Propósito: Gestión de estado centralizada
- Contiene: Store Zustand con datos y acciones asíncronas
- Patrón: Hook createStore retorna objeto con propiedades de estado y métodos de acción

**src/lib:**
- Propósito: Utilidades e integraciones de terceros
- Contiene: Funciones helper, cliente Supabase
- Archivos clave: utils.js (cn), supabase/client.js (base de datos)

**public:**
- Propósito: Activos estáticos (íconos, imágenes)
- Generado: No
- Commiteado: Sí

**dist:**
- Propósito: Salida compilada/construida
- Generado: Sí (por Vite durante `npm run build`)
- Commiteado: No

## Ubicaciones de Archivos Clave

**Puntos de Entrada:**
- `index.html` - Documento HTML con tag script apuntando a src/main.jsx
- `src/main.jsx` - Creación de la raíz React y renderizado de App
- `src/App.jsx` - Configuración del router y definición de rutas

**Configuración:**
- `vite.config.js` - Configuración del build Vite (plugin React, plugin PWA, alias @)
- `tailwind.config.js` - Extensiones del tema Tailwind, patrones de safelist
- `jsconfig.json` - Alias de rutas tipo TypeScript
- `postcss.config.js` - Procesamiento PostCSS para Tailwind

**Lógica Central:**
- `src/store/useFinanceStore.js` - Todo el estado de datos y operaciones Supabase
- `src/lib/supabase/client.js` - Cliente Supabase con config de variables de entorno

**Estilos:**
- `src/index.css` - CSS global, directivas Tailwind, clases utilitarias personalizadas (neu-*, bubble-glass, glass-nav, glow-*)
- `tailwind.config.js` - Configuración del tema con variables CSS

**Integración con Base de Datos:**
- `src/lib/supabase/client.js` - Inicialización del cliente Supabase

## Convenciones de Nomenclatura

**Archivos:**
- Componentes de página: PascalCase, coincide con el nombre de la ruta (Dashboard.jsx, Transactions.jsx)
- Componentes UI: PascalCase (Button.jsx, Card.jsx)
- Utilidades: camelCase (client.js, utils.js)
- Store: camelCase con prefijo "use" (useFinanceStore.js)
- Estilos: Coincide con el nombre del componente con extensión .css (App.css)

**Directorios:**
- Carpetas de características: plural en minúsculas (pages/, components/, store/, lib/)
- Características agrupadas: subdirectorios por categoría (ui/, supabase/)

**Componentes:**
- Exportados como named exports: `export function Button({ ... })`
- Default exports para componentes de página: `export default function Dashboard() { ... }`

**Clases CSS:**
- Utilidades Tailwind: convención estándar (flex, gap-3, px-4, text-sm, etc.)
- Utilidades personalizadas: patrón de prefijo (.neu-*, .bubble-*, .glass-*, .glow-*)
- Componentes: usan prop className con cn() para combinar

**Funciones:**
- Nomenclatura: camelCase (formatCurrency, getMonthName, getAccountStats)
- Acciones del store asíncronas: camelCase (fetchAll, addTransaction, deleteTransaction)
- Manejadores de eventos: camelCase (handleSubmit, handleDelete)

**Variables/Estado:**
- Estado UI: camelCase descriptivo (open, saving, filter, search, form)
- Estado de datos: sustantivos en plural (transactions, categories, accounts)
- Indicadores de carga: <nombreDato>Loading o loading (loading, txLoading)

## Dónde Agregar Código Nuevo

**Nueva Página/Ruta:**
1. Crear archivo: `src/pages/NombrePagina.jsx`
2. Importar useFinanceStore para datos: `const { data } = useFinanceStore()`
3. Agregar useEffect para fetch: `useEffect(() => { fetchAll() }, [])`
4. Registrar ruta en `src/App.jsx`: `<Route path="/ruta" element={<NombrePagina />} />`
5. Agregar item de nav en `src/components/Layout.jsx` si es necesario

**Nuevo Componente UI:**
1. Crear archivo: `src/components/ui/nombre-componente.jsx`
2. Aceptar props: className, variant (si aplica), size (si aplica), etc.
3. Usar cn() para combinar clases: `cn("clases-base", variants[variant], className)`
4. Exportar como named export: `export function NombreComponente({ ... })`
5. Opcionalmente definir objetos variant/size para variantes y tamaños

**Nuevo Componente de Característica:**
1. Crear subdirectorio: `src/components/NombreCaracteristica/`
2. Archivos de componente: `src/components/NombreCaracteristica/NombreComponente.jsx`
3. Helpers compartidos: `src/components/NombreCaracteristica/helpers.js`
4. Mantener la lógica de formateo/cálculo cerca de donde se usa

**Nueva Función Utilitaria:**
1. **Formateo de datos (moneda, fechas):** Mantener local en el componente de página o crear `src/lib/formatters.js`
2. **Combinación de clases:** Usar la función cn() existente en `src/lib/utils.js`
3. **Helpers UI:** Agregar a `src/lib/utils.js`
4. **Helpers Supabase:** Agregar a `src/lib/supabase/` (ej: `queries.js`, `mutations.js`)

**Nueva Acción del Store (operación financiera):**
1. Agregar método al store en `src/store/useFinanceStore.js`
2. Seguir el patrón: `nombreAccion: async (params) => { ... }`
3. Llamar Supabase vía `supabase.from(tabla).operacion()`
4. Llamar `get().fetchAll()` para sincronizar el estado después de mutaciones
5. Retornar error para que el llamador lo maneje

**Estilos de Nuevo Componente:**
1. **Si solo usa utilidades Tailwind:** Aplicar directamente en JSX con className
2. **Si usa estilos neumórficos personalizados:** Usar clases `.neu-card`, `.neu-card-sm`, `.neu-inset`, `.bubble-glass`, `.neu-pill`
3. **Si agrega nuevo estilo personalizado:** Agregar a `src/index.css` bajo @layer utilities
4. **Responsivo:** Usar `hidden sm:flex`, breakpoints de cuadrícula, `sm:pl-*` para cambios de layout

## Directorios Especiales

**src/assets:**
- Propósito: Imágenes, íconos, contenido estático
- Generado: No
- Commiteado: Sí
- Nota: Actualmente solo contiene react.svg sin uso

**dist:**
- Propósito: Salida del build de producción
- Generado: Sí (por `npm run build`)
- Commiteado: No
- Construible: Desde el script npm `vite build`

**node_modules:**
- Propósito: Dependencias instaladas
- Generado: Sí (por npm install)
- Commiteado: No
- Tamaño: Grande - excluido de git

**.env.local:**
- Propósito: Variables de entorno locales para la conexión a Supabase
- Generado: No (el usuario crea desde .env.example)
- Commiteado: No (en .gitignore)
- Variables requeridas: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY

**public:**
- Propósito: Activos estáticos servidos tal cual en la raíz
- Commiteado: Sí
- Contenido: Favicon, íconos PWA (192x192, 512x512), archivos manifest

---

*Análisis de estructura: 2026-04-05*
