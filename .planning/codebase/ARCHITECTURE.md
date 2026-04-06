# Architecture

**Analysis Date:** 2026-04-05

## Pattern Overview

**Overall:** Component-based SPA (Single Page Application) with centralized state management and direct database integration.

**Key Characteristics:**
- React + React Router for UI and navigation
- Zustand for client-side state management
- Supabase as backend (real-time database with JavaScript SDK)
- Responsive design with mobile-first approach (PWA)
- Neumorphic UI design language

## Layers

**Presentation Layer:**
- Purpose: Render UI and handle user interactions
- Location: `src/pages/`, `src/components/`
- Contains: Page components (Dashboard, Transactions, Accounts) and reusable UI components (button, card, dialog, input, select)
- Depends on: State management (Zustand store), utilities (cn function), UI libraries (React Router, Lucide icons, Recharts)
- Used by: React Router during navigation

**State Management Layer:**
- Purpose: Centralize data state and async operations
- Location: `src/store/useFinanceStore.js`
- Contains: Zustand store with state (transactions, categories, accounts, loading) and async actions (fetchAll, addTransaction, deleteTransaction, updateAccountBalance)
- Depends on: Supabase client
- Used by: All page components via `useFinanceStore` hook

**Integration Layer:**
- Purpose: Abstract external service communication
- Location: `src/lib/supabase/client.js`
- Contains: Supabase client initialization with environment variables
- Depends on: `@supabase/supabase-js` SDK
- Used by: Zustand store for database operations

**Utilities Layer:**
- Purpose: Provide shared helpers and utilities
- Location: `src/lib/utils.js`
- Contains: `cn()` function for class name merging (clsx + tailwind-merge)
- Depends on: clsx, tailwind-merge
- Used by: Components for conditional styling

**Layout Layer:**
- Purpose: Provide consistent navigation structure
- Location: `src/components/Layout.jsx`
- Contains: Desktop sidebar nav and mobile bottom nav, responsive layout wrapper
- Depends on: React Router (NavLink), Lucide icons, cn utility
- Used by: Root App component

## Data Flow

**Initial Load:**

1. User opens app → `main.jsx` renders App component
2. App component sets up React Router with BrowserRouter
3. Layout component renders current page (Dashboard/Transactions/Accounts)
4. Page component mounts, calls `useFinanceStore().fetchAll()` via useEffect
5. Store executes three parallel Supabase queries: transactions (with joins to categories and accounts), categories, accounts
6. Store updates state with fetched data, sets loading=false
7. Page component re-renders with data, displays formatted tables/charts

**Transaction Creation (Transactions page):**

1. User fills form in Dialog and submits
2. `handleSubmit` calls `addTransaction(formData)` from store
3. Store inserts record into Supabase `transactions` table
4. On success, store calls `fetchAll()` to refresh all data
5. Page closes dialog, resets form state, page re-renders with new transaction

**Transaction Deletion (Transactions page):**

1. User clicks delete button
2. `handleDelete` requests confirmation
3. Calls `deleteTransaction(id)` from store
4. Store deletes record from Supabase by id
5. On success, store calls `fetchAll()` to refresh
6. Page list re-renders without deleted transaction

**Account Balance Updates (triggered by transaction changes):**

1. Store action `updateAccountBalance(accountId, amount, type)` is available
2. Takes current account balance, adds/subtracts transaction amount based on type
3. Updates account record in Supabase

**State Management:**

- All application state lives in single Zustand store
- Components access state via `useFinanceStore()` hook
- Store automatically triggers re-renders when state changes
- Supabase acts as single source of truth for data persistence
- No local component state for data (only UI state like form fields, dialog open/close)

## Key Abstractions

**useFinanceStore (State Container):**
- Purpose: Centralize all financial data and operations
- Examples: `src/store/useFinanceStore.js`
- Pattern: Zustand store with async actions that interact with Supabase

**UI Components (Shadcn-style):**
- Purpose: Reusable, composable UI elements
- Examples: `src/components/ui/button.jsx`, `src/components/ui/card.jsx`, `src/components/ui/dialog.jsx`, `src/components/ui/input.jsx`, `src/components/ui/select.jsx`
- Pattern: Function components with className composition using cn() utility, support variant/size props

**Page Components (Route Handlers):**
- Purpose: Handle specific screens/routes
- Examples: `src/pages/Dashboard.jsx`, `src/pages/Transactions.jsx`, `src/pages/Accounts.jsx`
- Pattern: Fetch data on mount, compute derived data with useMemo, render formatted display

**Format Utilities:**
- Purpose: Consistent data formatting (currency, dates)
- Pattern: Utility functions defined locally in components (formatCurrency, getMonthName)

## Entry Points

**Application Entry (`src/main.jsx`):**
- Location: `src/main.jsx`
- Triggers: Script tag in `index.html` with `type="module"`
- Responsibilities: Create React root, render App component with StrictMode

**Router Entry (`src/App.jsx`):**
- Location: `src/App.jsx`
- Triggers: Loaded by main.jsx
- Responsibilities: Set up BrowserRouter, define routes (/, /transacciones, /cuentas), wrap with Layout component

**Page Routes:**
- `/` → `src/pages/Dashboard.jsx` - Financial overview with balance, monthly income/expenses, chart, recent transactions
- `/transacciones` → `src/pages/Transactions.jsx` - Transaction management (list, add, delete, filter, search)
- `/cuentas` → `src/pages/Accounts.jsx` - Account management and statistics

## Error Handling

**Strategy:** Basic error capture with manual error checking

**Patterns:**
- Supabase queries return `{ data, error }` tuples
- Store checks `if (!error)` to determine success
- Errors are silently ignored (not logged or displayed to user)
- Loading state prevents UI interaction during async operations
- Form submission disabled during save (`setSaving` state)

## Cross-Cutting Concerns

**Logging:** No logging implemented. Use browser console for debugging during development.

**Validation:** Client-side only:
- Transactions: amount and date are required in form
- Amounts: parsed as floats
- Categories: filtered by transaction type (income/expense)

**Authentication:** Supabase anonymous key used (defined in environment variables). No user login required for MVP.

**Styling:** Tailwind CSS with custom neumorphic design utility classes defined in `src/index.css`:
- `.neu-card` - Raised neumorphic card
- `.neu-card-sm` - Smaller neumorphic card
- `.neu-inset` - Depressed/inset neumorphic element
- `.bubble-glass` - Glassmorphism active state
- `.neu-pill` - Rounded pill shape for toggles
- `.glass-nav` - Navigation glass effect
- Glow effects (`.glow-green`, `.glow-red`, `.glow-white`)

**Responsive Design:**
- Mobile-first: bottom nav, single column layout
- Breakpoint `sm`: desktop sidebar, two-column grid layouts
- Classes: `hidden sm:flex`, `grid grid-cols-2`, `sm:pl-60`

---

*Architecture analysis: 2026-04-05*
