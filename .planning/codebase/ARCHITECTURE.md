# Arquitectura

**Fecha de Análisis:** 2026-04-05

## Visión General del Patrón

**General:** SPA (Single Page Application) basada en componentes con gestión de estado centralizada e integración directa con la base de datos.

**Características Clave:**
- React + React Router para UI y navegación
- Zustand para gestión de estado del lado del cliente
- Supabase como backend (base de datos en tiempo real con JavaScript SDK)
- Diseño responsivo con enfoque mobile-first (PWA)
- Lenguaje de diseño UI neumórfico

## Capas

**Capa de Presentación:**
- Propósito: Renderizar UI y manejar interacciones del usuario
- Ubicación: `src/pages/`, `src/components/`
- Contiene: Componentes de página (Dashboard, Transactions, Accounts) y componentes UI reutilizables (button, card, dialog, input, select)
- Depende de: Gestión de estado (store Zustand), utilidades (función cn), librerías UI (React Router, íconos Lucide, Recharts)
- Usado por: React Router durante la navegación

**Capa de Gestión de Estado:**
- Propósito: Centralizar el estado de datos y operaciones asíncronas
- Ubicación: `src/store/useFinanceStore.js`
- Contiene: Store Zustand con estado (transactions, categories, accounts, loading) y acciones asíncronas (fetchAll, addTransaction, deleteTransaction, updateAccountBalance)
- Depende de: Cliente Supabase
- Usado por: Todos los componentes de página vía hook `useFinanceStore`

**Capa de Integración:**
- Propósito: Abstraer la comunicación con servicios externos
- Ubicación: `src/lib/supabase/client.js`
- Contiene: Inicialización del cliente Supabase con variables de entorno
- Depende de: SDK `@supabase/supabase-js`
- Usado por: Store Zustand para operaciones de base de datos

**Capa de Utilidades:**
- Propósito: Proveer helpers y utilidades compartidas
- Ubicación: `src/lib/utils.js`
- Contiene: Función `cn()` para combinar nombres de clases (clsx + tailwind-merge)
- Depende de: clsx, tailwind-merge
- Usado por: Componentes para estilos condicionales

**Capa de Layout:**
- Propósito: Proveer una estructura de navegación consistente
- Ubicación: `src/components/Layout.jsx`
- Contiene: Nav sidebar de escritorio y nav inferior móvil, wrapper de layout responsivo
- Depende de: React Router (NavLink), íconos Lucide, utilidad cn
- Usado por: Componente raíz App

## Flujo de Datos

**Carga Inicial:**

1. El usuario abre la app → `main.jsx` renderiza el componente App
2. El componente App configura React Router con BrowserRouter
3. El componente Layout renderiza la página actual (Dashboard/Transactions/Accounts)
4. El componente de página se monta, llama a `useFinanceStore().fetchAll()` vía useEffect
5. El store ejecuta tres consultas paralelas a Supabase: transactions (con joins a categories y accounts), categories, accounts
6. El store actualiza el estado con los datos obtenidos, establece loading=false
7. El componente de página se re-renderiza con los datos, muestra tablas/gráficos formateados

**Creación de Transacción (página Transactions):**

1. El usuario llena el formulario en el Dialog y lo envía
2. `handleSubmit` llama a `addTransaction(formData)` desde el store
3. El store inserta el registro en la tabla `transactions` de Supabase
4. En caso de éxito, el store llama a `fetchAll()` para refrescar todos los datos
5. La página cierra el dialog, resetea el estado del formulario, la página se re-renderiza con la nueva transacción

**Eliminación de Transacción (página Transactions):**

1. El usuario hace clic en el botón eliminar
2. `handleDelete` solicita confirmación
3. Llama a `deleteTransaction(id)` desde el store
4. El store elimina el registro de Supabase por id
5. En caso de éxito, el store llama a `fetchAll()` para refrescar
6. La lista de la página se re-renderiza sin la transacción eliminada

**Actualización de Saldo de Cuenta (disparado por cambios en transacciones):**

1. La acción del store `updateAccountBalance(accountId, amount, type)` está disponible
2. Toma el saldo actual de la cuenta, suma/resta el monto de la transacción según el tipo
3. Actualiza el registro de la cuenta en Supabase

**Gestión de Estado:**

- Todo el estado de la aplicación vive en un único store Zustand
- Los componentes acceden al estado vía el hook `useFinanceStore()`
- El store automáticamente dispara re-renders cuando cambia el estado
- Supabase actúa como fuente única de verdad para la persistencia de datos
- Sin estado local de componente para datos (solo estado UI como campos de formulario, diálogos abiertos/cerrados)

## Abstracciones Clave

**useFinanceStore (Contenedor de Estado):**
- Propósito: Centralizar todos los datos financieros y operaciones
- Ejemplos: `src/store/useFinanceStore.js`
- Patrón: Store Zustand con acciones asíncronas que interactúan con Supabase

**Componentes UI (estilo Shadcn):**
- Propósito: Elementos UI reutilizables y componibles
- Ejemplos: `src/components/ui/button.jsx`, `src/components/ui/card.jsx`, `src/components/ui/dialog.jsx`, `src/components/ui/input.jsx`, `src/components/ui/select.jsx`
- Patrón: Componentes de función con composición de className usando la utilidad cn(), soportan props de variante/tamaño

**Componentes de Página (Manejadores de Ruta):**
- Propósito: Manejar pantallas/rutas específicas
- Ejemplos: `src/pages/Dashboard.jsx`, `src/pages/Transactions.jsx`, `src/pages/Accounts.jsx`
- Patrón: Obtiene datos en el mount, computa datos derivados con useMemo, renderiza display formateado

**Utilidades de Formato:**
- Propósito: Formateo consistente de datos (moneda, fechas)
- Patrón: Funciones utilitarias definidas localmente en los componentes (formatCurrency, getMonthName)

## Puntos de Entrada

**Entrada de la Aplicación (`src/main.jsx`):**
- Ubicación: `src/main.jsx`
- Disparado por: Tag script en `index.html` con `type="module"`
- Responsabilidades: Crear raíz React, renderizar componente App con StrictMode

**Entrada del Router (`src/App.jsx`):**
- Ubicación: `src/App.jsx`
- Disparado por: Cargado por main.jsx
- Responsabilidades: Configurar BrowserRouter, definir rutas (/, /transacciones, /cuentas), envolver con componente Layout

**Rutas de Páginas:**
- `/` → `src/pages/Dashboard.jsx` - Vista general financiera con saldo, ingresos/gastos mensuales, gráfico, transacciones recientes
- `/transacciones` → `src/pages/Transactions.jsx` - Gestión de transacciones (lista, agregar, eliminar, filtrar, buscar)
- `/cuentas` → `src/pages/Accounts.jsx` - Gestión de cuentas y estadísticas

## Manejo de Errores

**Estrategia:** Captura básica de errores con verificación manual

**Patrones:**
- Las consultas de Supabase retornan tuplas `{ data, error }`
- El store verifica `if (!error)` para determinar el éxito
- Los errores son ignorados silenciosamente (no se registran ni se muestran al usuario)
- El estado de carga previene interacciones de UI durante operaciones asíncronas
- El envío de formularios se deshabilita durante el guardado (estado `setSaving`)

## Preocupaciones Transversales

**Logging:** Sin logging implementado. Usar la consola del navegador para depuración durante el desarrollo.

**Validación:** Solo del lado del cliente:
- Transacciones: monto y fecha son requeridos en el formulario
- Montos: analizados como flotantes
- Categorías: filtradas por tipo de transacción (ingreso/gasto)

**Autenticación:** Clave anónima de Supabase usada (definida en variables de entorno). No se requiere login de usuario para el MVP.

**Estilos:** Tailwind CSS con clases de diseño neumórfico custom definidas en `src/index.css`:
- `.neu-card` - Tarjeta neumórfica elevada
- `.neu-card-sm` - Tarjeta neumórfica más pequeña
- `.neu-inset` - Elemento neumórfico hundido/insertado
- `.bubble-glass` - Estado activo de glassmorfismo
- `.neu-pill` - Forma de píldora redondeada para toggles
- `.glass-nav` - Efecto de cristal en la navegación
- Efectos de brillo (`.glow-green`, `.glow-red`, `.glow-white`)

**Diseño Responsivo:**
- Mobile-first: nav inferior, layout de una columna
- Breakpoint `sm`: sidebar de escritorio, layouts de cuadrícula de dos columnas
- Clases: `hidden sm:flex`, `grid grid-cols-2`, `sm:pl-60`

---

*Análisis de arquitectura: 2026-04-05*
