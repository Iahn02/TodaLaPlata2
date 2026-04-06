# Coding Conventions

**Analysis Date:** 2026-04-05

## Naming Patterns

**Files:**
- React components: PascalCase (e.g., `Dashboard.jsx`, `Layout.jsx`, `Button.jsx`)
- UI primitives: lowercase (e.g., `button.jsx`, `input.jsx`, `card.jsx`, `dialog.jsx`)
- Utilities/utilities: camelCase (e.g., `useFinanceStore.js`, `client.js`, `utils.js`)
- Store hooks: camelCase with `use` prefix (e.g., `useFinanceStore.js`)

**Functions:**
- React components: PascalCase (exported default function)
- Helper functions: camelCase (e.g., `formatCurrency()`, `getMonthName()`, `getAccountStats()`)
- Event handlers: camelCase with `handle` prefix (e.g., `handleSubmit()`, `handleDelete()`)
- Custom hooks: camelCase with `use` prefix (e.g., `useFinanceStore`)

**Variables:**
- React state/props: camelCase (e.g., `transactions`, `accounts`, `loading`)
- Constants: camelCase (e.g., `emptyForm`, `navItems`, `accountIcons`)
- UI size/variant definitions: camelCase (e.g., `variants`, `sizes`)

**Types:**
- Component props: Object destructuring pattern (no explicit type definitions in JS)
- Component configuration objects: camelCase keys (e.g., `{ to, icon, label }`)

## Code Style

**Formatting:**
- No explicit prettier config found, but observed patterns:
  - 2-space indentation
  - Single quotes for strings
  - Implicit semicolon insertion (ESLint default)
  - Arrow functions used consistently

**Linting:**
- ESLint 9.13 with `@eslint/js` recommended config
- Config: `eslint.config.js` (flat config format)
- Includes: `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- Key rules:
  - React JSX runtime enabled (no React import required)
  - `react-refresh/only-export-components` warning for default exports
  - `jsx-no-target-blank` disabled
  - Browser globals enabled
  - ECMAScript 2020+ support

## Import Organization

**Order:**
1. React/external libraries (react, react-dom, react-router-dom, zustand)
2. Third-party UI libraries (lucide-react, recharts)
3. Internal absolute imports using `@/` alias

**Path Aliases:**
- `@/` → `./src/` (configured in `jsconfig.json` and `vite.config.js`)
- Always use absolute imports with `@/` for internal code
- Examples: `@/store/useFinanceStore`, `@/components/Layout`, `@/lib/utils`

**Barrel File Pattern:**
- Export named exports from component files: `export function Button(...)`
- No wildcard imports observed

## Error Handling

**Patterns:**
- Destructuring Supabase response: `const { error } = await supabase.from(...)`
- Conditional error checking: `if (!error) { /* success */ }`
- Return error object: `return { error }`
- Loading state pattern: `const [saving, setSaving] = useState(false)` with setter
- No try-catch blocks observed; Supabase errors returned as objects
- Confirmation dialogs for destructive actions: `if (confirm('message')) { ... }`

**Error Communication:**
- UI feedback via loading states (spinners, button disabled state)
- No error toast/alert components implemented
- Empty state messaging for lists: `"No hay movimientos."` (Spanish locale)

## Logging

**Framework:** Native `console` object

**Patterns:**
- No console logging detected in source code
- Observability through React DevTools + loading/error states
- No structured logging framework (winston, pino, etc.)

## Comments

**When to Comment:**
- Minimal comments in code; clear naming preferred
- Inline comments only for complex CSS class combinations or non-obvious logic
- No JSDoc/TSDoc documentation found

**JSDoc/TSDoc:**
- Not used in this codebase
- JavaScript files without type annotations

## Function Design

**Size:**
- Utility functions small and focused (e.g., `formatCurrency()`, `getMonthName()`)
- Page components and store methods larger (50-260 lines) with clear responsibility

**Parameters:**
- Event handlers: single parameter (event object) or destructured
- Data functions: single object parameter or destructured args
- No required parameters documentation

**Return Values:**
- Components: JSX elements
- Data functions: objects with `{ error, data }` structure (Supabase pattern)
- Utility functions: formatted values or computed results
- Void for side effects (form submission, deletion)

## Module Design

**Exports:**
- Named exports preferred for utilities: `export function cn(...)`
- Default exports for components: `export default function Dashboard()`
- Store exports as named constant: `export const useFinanceStore = create(...)`

**Barrel Files:**
- Not used; direct imports from component files
- Example: `import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'`
- UI components grouped by purpose (all in `ui/` directory)

## Component Patterns

**Functional Components:**
- All components use function declaration or arrow function
- React hooks used: `useEffect`, `useMemo`, `useState`
- No class components

**State Management:**
- Zustand store (`useFinanceStore`) for app state
- Local state with `useState` for UI state (form, dialog open, filter, search)
- `useMemo` for expensive computations (monthly aggregations, chart data)

**Data Fetching:**
- `useEffect` with empty dependency array for initial fetch
- Store method `fetchAll()` called on mount
- No loading race condition protection

**Styling:**
- Tailwind CSS with custom class names (e.g., `neu-card`, `bubble-glass`, `glow-white`)
- Utility function `cn()` for conditional class merging (uses `clsx` + `tailwind-merge`)
- Inline styles for custom fonts and CSS gradients

---

*Convention analysis: 2026-04-05*
