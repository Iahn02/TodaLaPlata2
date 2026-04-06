# Convenciones de Código

**Fecha de Análisis:** 2026-04-05

## Patrones de Nomenclatura

**Archivos:**
- Componentes React: PascalCase (ej: `Dashboard.jsx`, `Layout.jsx`, `Button.jsx`)
- Primitivos UI: minúsculas (ej: `button.jsx`, `input.jsx`, `card.jsx`, `dialog.jsx`)
- Utilidades: camelCase (ej: `useFinanceStore.js`, `client.js`, `utils.js`)
- Hooks de store: camelCase con prefijo `use` (ej: `useFinanceStore.js`)

**Funciones:**
- Componentes React: PascalCase (función exportada por defecto)
- Funciones helper: camelCase (ej: `formatCurrency()`, `getMonthName()`, `getAccountStats()`)
- Manejadores de eventos: camelCase con prefijo `handle` (ej: `handleSubmit()`, `handleDelete()`)
- Hooks personalizados: camelCase con prefijo `use` (ej: `useFinanceStore`)

**Variables:**
- Estado/props de React: camelCase (ej: `transactions`, `accounts`, `loading`)
- Constantes: camelCase (ej: `emptyForm`, `navItems`, `accountIcons`)
- Definiciones de tamaño/variante UI: camelCase (ej: `variants`, `sizes`)

**Tipos:**
- Props de componentes: patrón de desestructuración de objetos (sin definiciones de tipo explícitas en JS)
- Objetos de configuración de componentes: claves camelCase (ej: `{ to, icon, label }`)

## Estilo de Código

**Formato:**
- Sin configuración de prettier explícita, pero los patrones observados son:
  - Indentación de 2 espacios
  - Comillas simples para strings
  - Inserción implícita de punto y coma (por defecto de ESLint)
  - Funciones flecha usadas de forma consistente

**Linting:**
- ESLint 9.13 con configuración recomendada de `@eslint/js`
- Config: `eslint.config.js` (formato de configuración plana)
- Incluye: `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- Reglas clave:
  - JSX runtime de React habilitado (no se requiere importar React)
  - Advertencia `react-refresh/only-export-components` para exportaciones por defecto
  - `jsx-no-target-blank` deshabilitado
  - Globales del navegador habilitados
  - Soporte ECMAScript 2020+

## Organización de Imports

**Orden:**
1. React/librerías externas (react, react-dom, react-router-dom, zustand)
2. Librerías UI de terceros (lucide-react, recharts)
3. Imports absolutos internos usando el alias `@/`

**Alias de Ruta:**
- `@/` → `./src/` (configurado en `jsconfig.json` y `vite.config.js`)
- Siempre usar imports absolutos con `@/` para código interno
- Ejemplos: `@/store/useFinanceStore`, `@/components/Layout`, `@/lib/utils`

**Patrón de Archivo Barrel:**
- Exportar named exports desde archivos de componentes: `export function Button(...)`
- Sin imports con wildcard observados

## Manejo de Errores

**Patrones:**
- Desestructuración de respuesta Supabase: `const { error } = await supabase.from(...)`
- Verificación condicional de error: `if (!error) { /* éxito */ }`
- Retornar objeto de error: `return { error }`
- Patrón de estado de carga: `const [saving, setSaving] = useState(false)` con setter
- Sin bloques try-catch observados; los errores de Supabase se retornan como objetos
- Diálogos de confirmación para acciones destructivas: `if (confirm('mensaje')) { ... }`

**Comunicación de Errores:**
- Retroalimentación UI vía estados de carga (spinners, estado de botón deshabilitado)
- Sin componentes de toast/alert de error implementados
- Mensajes de estado vacío para listas: `"No hay movimientos."` (locale en español)

## Logging

**Framework:** Objeto nativo `console`

**Patrones:**
- Sin logging en consola detectado en el código fuente
- Observabilidad a través de React DevTools + estados de carga/error
- Sin framework de logging estructurado (winston, pino, etc.)

## Comentarios

**Cuándo Comentar:**
- Comentarios mínimos en el código; se prefiere nomenclatura clara
- Comentarios inline solo para combinaciones complejas de clases CSS o lógica no obvia
- Sin documentación JSDoc/TSDoc encontrada

**JSDoc/TSDoc:**
- No usado en este codebase
- Archivos JavaScript sin anotaciones de tipo

## Diseño de Funciones

**Tamaño:**
- Funciones utilitarias pequeñas y enfocadas (ej: `formatCurrency()`, `getMonthName()`)
- Componentes de página y métodos del store más grandes (50-260 líneas) con responsabilidad clara

**Parámetros:**
- Manejadores de eventos: parámetro único (objeto evento) o desestructurado
- Funciones de datos: parámetro de objeto único o args desestructurados
- Sin documentación de parámetros requeridos

**Valores de Retorno:**
- Componentes: elementos JSX
- Funciones de datos: objetos con estructura `{ error, data }` (patrón Supabase)
- Funciones utilitarias: valores formateados o resultados computados
- Void para efectos secundarios (envío de formulario, eliminación)

## Diseño de Módulos

**Exports:**
- Named exports preferidos para utilidades: `export function cn(...)`
- Default exports para componentes: `export default function Dashboard()`
- Store exportado como constante nombrada: `export const useFinanceStore = create(...)`

**Archivos Barrel:**
- No usados; imports directos desde archivos de componentes
- Ejemplo: `import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'`
- Componentes UI agrupados por propósito (todos en el directorio `ui/`)

## Patrones de Componentes

**Componentes Funcionales:**
- Todos los componentes usan declaración de función o función flecha
- Hooks de React usados: `useEffect`, `useMemo`, `useState`
- Sin componentes de clase

**Gestión de Estado:**
- Store Zustand (`useFinanceStore`) para estado de la app
- Estado local con `useState` para estado UI (formulario, diálogo abierto, filtro, búsqueda)
- `useMemo` para cálculos costosos (agregaciones mensuales, datos de gráficos)

**Obtención de Datos:**
- `useEffect` con array de dependencias vacío para fetch inicial
- Método `fetchAll()` del store llamado en el mount
- Sin protección contra condiciones de carrera de carga

**Estilos:**
- Tailwind CSS con nombres de clase custom (ej: `neu-card`, `bubble-glass`, `glow-white`)
- Función utilitaria `cn()` para combinación condicional de clases (usa `clsx` + `tailwind-merge`)
- Estilos inline para fuentes personalizadas y gradientes CSS

---

*Análisis de convenciones: 2026-04-05*
