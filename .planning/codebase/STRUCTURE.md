# Codebase Structure

**Analysis Date:** 2026-04-05

## Directory Layout

```
TodaLaPlata2/
├── src/                           # Main source code
│   ├── main.jsx                   # React root entry point
│   ├── App.jsx                    # Router setup and route definitions
│   ├── index.css                  # Global styles, Tailwind, custom utilities
│   ├── App.css                    # (Empty, not used)
│   ├── components/                # Reusable React components
│   │   ├── Layout.jsx             # Navigation layout (sidebar + bottom nav)
│   │   └── ui/                    # Shadcn-style UI component library
│   │       ├── badge.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── dialog.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       └── select.jsx
│   ├── pages/                     # Route page components
│   │   ├── Dashboard.jsx          # Main overview (balance, charts, recent txns)
│   │   ├── Transactions.jsx       # Transaction management (CRUD, filter, search)
│   │   └── Accounts.jsx           # Account list and statistics
│   ├── store/                     # Zustand state management
│   │   └── useFinanceStore.js     # Central finance data and operations
│   ├── lib/                       # Utilities and integrations
│   │   ├── utils.js               # cn() class name helper
│   │   └── supabase/
│   │       └── client.js          # Supabase client initialization
│   └── assets/                    # Images and static assets
│       └── react.svg
├── public/                        # Static files served as-is
├── index.html                     # HTML entry point
├── package.json                   # Dependencies and scripts
├── package-lock.json              # Locked dependency versions
├── vite.config.js                 # Vite build config (React + PWA plugin)
├── jsconfig.json                  # Path aliases (@/* → src/*)
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS plugins for Tailwind
├── eslint.config.js               # ESLint rules
├── components.json                # Shadcn UI config
├── .env.example                   # Example environment variables
├── .env.local                     # Environment variables (git ignored)
├── .gitignore                     # Git ignore rules
└── README.md                      # Project documentation
```

## Directory Purposes

**src:**
- Purpose: All application source code
- Contains: React components, pages, state management, utilities, styles
- Key files: main.jsx (entry), App.jsx (router), index.css (globals)

**src/components:**
- Purpose: Reusable UI components and layout
- Contains: Layout wrapper, UI component library
- Key files: Layout.jsx (navigation structure)

**src/components/ui:**
- Purpose: Shadcn-style primitive UI components
- Contains: Button, Input, Card, Dialog, Label, Select, Badge
- Pattern: Function components with props (className, variant, size, etc.)

**src/pages:**
- Purpose: Page-level components that map to routes
- Contains: Dashboard, Transactions, Accounts
- Pattern: Fetch data on mount, compute display data, render formatted UI

**src/store:**
- Purpose: Centralized state management
- Contains: Zustand store with data and async actions
- Pattern: createStore hook returns object with state properties and action methods

**src/lib:**
- Purpose: Utilities and third-party integrations
- Contains: Helper functions, Supabase client
- Key files: utils.js (cn), supabase/client.js (database)

**public:**
- Purpose: Static assets (icons, images)
- Generated: No
- Committed: Yes

**dist:**
- Purpose: Built/compiled output
- Generated: Yes (by Vite during `npm run build`)
- Committed: No

## Key File Locations

**Entry Points:**
- `index.html` - HTML document with script tag pointing to src/main.jsx
- `src/main.jsx` - React root creation and App render
- `src/App.jsx` - Router configuration and route definitions

**Configuration:**
- `vite.config.js` - Vite build settings (React plugin, PWA plugin, @ alias)
- `tailwind.config.js` - Tailwind theme extensions, safelist patterns
- `jsconfig.json` - TypeScript-like path aliases
- `postcss.config.js` - PostCSS processing for Tailwind

**Core Logic:**
- `src/store/useFinanceStore.js` - All data state and Supabase operations
- `src/lib/supabase/client.js` - Supabase client with env var config

**Styling:**
- `src/index.css` - Global CSS, Tailwind directives, custom utility classes (neu-*, bubble-glass, glass-nav, glow-*)
- `tailwind.config.js` - CSS variable theme configuration

**Database Integration:**
- `src/lib/supabase/client.js` - Supabase client initialization

## Naming Conventions

**Files:**
- Page components: PascalCase, match route name (Dashboard.jsx, Transactions.jsx)
- UI components: PascalCase (Button.jsx, Card.jsx)
- Utilities: camelCase (client.js, utils.js)
- Store: Camel case with "use" prefix (useFinanceStore.js)
- Styles: Match component name with .css extension (App.css)

**Directories:**
- Feature folders: plural lowercase (pages/, components/, store/, lib/)
- Grouped features: subdirectories for category (ui/, supabase/)

**Components:**
- Exported as named exports: `export function Button({ ... })`
- Default exports for page components: `export default function Dashboard() { ... }`

**CSS Classes:**
- Tailwind utilities: standard convention (flex, gap-3, px-4, text-sm, etc.)
- Custom utilities: prefix pattern (.neu-*, .bubble-*, .glass-*, .glow-*)
- Components: use className prop with cn() for merging

**Functions:**
- Naming: camelCase (formatCurrency, getMonthName, getAccountStats)
- Async store actions: camelCase (fetchAll, addTransaction, deleteTransaction)
- Event handlers: camelCase (handleSubmit, handleDelete)

**Variables/State:**
- UI state: descriptive camelCase (open, saving, filter, search, form)
- Data state: plural nouns (transactions, categories, accounts)
- Loading indicators: <dataName>Loading or loading (loading, txLoading)

## Where to Add New Code

**New Page/Route:**
1. Create file: `src/pages/NewPageName.jsx`
2. Import useFinanceStore for data: `const { data } = useFinanceStore()`
3. Add useEffect to fetch: `useEffect(() => { fetchAll() }, [])`
4. Register route in `src/App.jsx`: `<Route path="/path" element={<NewPageName />} />`
5. Add nav item in `src/components/Layout.jsx` if needed

**New UI Component:**
1. Create file: `src/components/ui/component-name.jsx`
2. Accept props: className, variant (if applicable), size (if applicable), etc.
3. Use cn() to merge classes: `cn("base-classes", variants[variant], className)`
4. Export as named export: `export function ComponentName({ ... })`
5. Optionally define variant/size objects for variants and sizes

**New Feature/Feature-specific Component:**
1. Create subdirectory: `src/components/FeatureName/`
2. Component files: `src/components/FeatureName/ComponentName.jsx`
3. Shared helpers: `src/components/FeatureName/helpers.js`
4. Keep formatting/computing logic close to where it's used

**New Utility Function:**
1. **Data formatting (currency, dates):** Keep local in page component or create `src/lib/formatters.js`
2. **Class merging:** Use existing `src/lib/utils.js` cn() function
3. **UI helpers:** Add to `src/lib/utils.js`
4. **Supabase helpers:** Add to `src/lib/supabase/` (e.g., `queries.js`, `mutations.js`)

**New Store Action (Financial operation):**
1. Add method to store in `src/store/useFinanceStore.js`
2. Follow pattern: `actionName: async (params) => { ... }`
3. Call Supabase via `supabase.from(table).operation()`
4. Call `get().fetchAll()` to sync state after mutations
5. Return error for caller to handle

**Styling New Component:**
1. **If using Tailwind utilities only:** Apply directly in JSX with className
2. **If using custom neumorphic styles:** Use `.neu-card`, `.neu-card-sm`, `.neu-inset`, `.bubble-glass`, `.neu-pill` classes
3. **If adding new custom style:** Add to `src/index.css` under @layer utilities
4. **Responsive:** Use `hidden sm:flex`, grid breakpoints, `sm:pl-*` for layout changes

## Special Directories

**src/assets:**
- Purpose: Images, icons, static content
- Generated: No
- Committed: Yes
- Note: Currently only contains unused react.svg

**dist:**
- Purpose: Production build output
- Generated: Yes (by `npm run build`)
- Committed: No
- Buildable: From npm script `vite build`

**node_modules:**
- Purpose: Installed dependencies
- Generated: Yes (by npm install)
- Committed: No
- Size: Large - excluded from git

**.env.local:**
- Purpose: Local environment variables for Supabase connection
- Generated: No (user creates from .env.example)
- Committed: No (in .gitignore)
- Required vars: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY

**public:**
- Purpose: Static assets served as-is at root
- Committed: Yes
- Contents: Favicon, PWA icons (192x192, 512x512), manifest files

---

*Structure analysis: 2026-04-05*
