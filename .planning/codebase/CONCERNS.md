# Codebase Concerns

**Analysis Date:** 2026-04-05

## Tech Debt

**Error Handling Not Implemented:**
- Issue: Store methods return `{ error }` but errors are never displayed to users. Failed operations silently continue.
- Files: `src/store/useFinanceStore.js`, `src/pages/Transactions.jsx`
- Impact: Users cannot see when transaction creation or deletion fails. Data inconsistencies can occur without notification.
- Fix approach: Add error state to store, display error toast/modal in UI components, validate responses before state updates.

**Missing Input Validation:**
- Issue: Form submission validates only that amount and date are present (`if (!form.amount || !form.date)`), but doesn't validate amount > 0, date format, or numeric type before parsing.
- Files: `src/pages/Transactions.jsx` (line 46)
- Impact: Invalid transactions (negative amounts, malformed dates) could be saved to database. User can enter "abc" in amount field and parseFloat returns NaN.
- Fix approach: Add client-side validation before submission, implement server-side validation in Supabase, set `step="0.01" min="0"` attributes properly on input (already present but not enforced).

**No Loading State for Async Operations:**
- Issue: `fetchAll()` called without dependency in useEffect (line 34-36 in Dashboard/Transactions/Accounts). Missing dependency array causes re-fetching on every render.
- Files: `src/pages/Dashboard.jsx` (line 36), `src/pages/Transactions.jsx` (line 34), `src/pages/Accounts.jsx` (line 27)
- Impact: Potential infinite fetch loops, network performance degradation, unnecessary database queries.
- Fix approach: Add empty dependency array `[]` to useEffect to fetch only on mount.

**Inefficient State Refresh Pattern:**
- Issue: Every mutation (`addTransaction`, `deleteTransaction`, `updateAccountBalance`) refetches ALL data instead of optimistic updates.
- Files: `src/store/useFinanceStore.js` (lines 10-16, 27, 33, 43)
- Impact: Slow UI feedback, high network usage, poor UX especially on mobile or slow connections. Transactions take multiple seconds to appear/disappear.
- Fix approach: Implement optimistic updates - update local state immediately, revert on error. Only do full refetch if needed.

**Type Safety Missing Completely:**
- Issue: Codebase uses `.jsx` but no TypeScript. No prop validation, no type hints for Zustand store.
- Files: Entire codebase
- Impact: Runtime errors undetected, refactoring errors, IDE autocomplete missing, data validation gaps.
- Fix approach: Migrate to `.tsx`, add PropTypes as minimum, or add TypeScript and tsconfig setup.

## Known Bugs

**Date String Handling Inconsistent:**
- Symptoms: Timezone offset issues possible when parsing dates. Manual `T00:00:00` appended to date strings.
- Files: `src/pages/Dashboard.jsx` (lines 16, 44, 206), `src/pages/Transactions.jsx` (line 139), `src/pages/Accounts.jsx` (line 29)
- Trigger: Viewing transactions on different timezone from where they were created could show wrong dates.
- Workaround: None - data integrity at risk. Store dates as ISO strings with explicit timezone info.

**Soft Delete Confirmation Uses `confirm()` Browser Dialog:**
- Symptoms: Native browser confirmation dialog (unstyled, jarring).
- Files: `src/pages/Transactions.jsx` (line 61)
- Trigger: User clicks delete button
- Workaround: None. UX inconsistent with app design.
- Fix approach: Replace with custom modal dialog matching app design, add undo option.

**Number Coercion in Calculations:**
- Symptoms: `Number(t.amount)` called throughout, but database may store as strings. No validation on database schema.
- Files: `src/pages/Dashboard.jsx` (lines 49, 53, 57, 64, 65, 84, 94), `src/pages/Accounts.jsx` (lines 29, 33, 34, 84, 94)
- Trigger: If database stores amounts as text instead of numeric, calculations fail silently or show NaN.
- Workaround: None - requires database schema verification.

## Security Considerations

**Exposed Supabase Credentials:**
- Risk: Anon key visible in environment file and source code. Any user can see the key in browser DevTools and make unauthorized API calls to Supabase with full access to the anon role.
- Files: `src/lib/supabase/client.js`, `.env.local`
- Current mitigation: Supabase RLS (Row-Level Security) policies assumed but not verified in code.
- Recommendations:
  1. Implement RLS policies in Supabase to restrict data access by user
  2. Use session/user ID in queries to enforce ownership
  3. Never assume anon key is "safe" - always use RLS policies
  4. Add `.env.local` to `.gitignore` explicitly (check if present)

**No Authentication System Implemented:**
- Risk: Anyone can access all accounts and transactions. No user login, no session management, no user isolation.
- Files: Entire app - missing `src/lib/auth`, missing auth checks in store, missing user ID in data model
- Current mitigation: None
- Recommendations:
  1. Implement Supabase Auth with email/password or OAuth
  2. Add auth state to store (currentUser)
  3. Filter all queries by current user ID
  4. Protect sensitive routes with auth guard
  5. Store user_id on all financial records

**No Input Sanitization:**
- Risk: Description and category names from user input displayed directly in DOM without escaping.
- Files: `src/pages/Dashboard.jsx` (line 203), `src/pages/Transactions.jsx` (line 136), display of `t.description` and category names
- Current mitigation: React auto-escapes by default, but custom HTML in dialog inline styles could be vulnerable
- Recommendations: Maintain React's default XSS protection, validate description input length (max 255 chars), avoid dangerouslySetInnerHTML.

**Unencrypted Data in Transit:**
- Risk: Relies entirely on HTTPS provided by Supabase. No additional encryption for sensitive financial data.
- Current mitigation: HTTPS provided by Supabase (verify in production)
- Recommendations:
  1. Ensure only HTTPS connections (no fallback to HTTP)
  2. Consider E2E encryption for sensitive fields if needed
  3. Add CSP headers to prevent MITM attacks

**Dialog Backdrop Click Closes Modal Without Confirmation:**
- Risk: User can accidentally close transaction dialog by clicking outside, losing form data.
- Files: `src/components/ui/dialog.jsx` (line 10)
- Current mitigation: None
- Recommendations: Add confirmation if form has unsaved changes, or disable backdrop close while form is dirty.

## Performance Bottlenecks

**N+1 Query Pattern in Account Stats:**
- Problem: `getAccountStats()` called in map loop, each iteration filters entire transactions array.
- Files: `src/pages/Accounts.jsx` (lines 31-36, 104)
- Cause: Function re-filters all transactions for each account. With 1000+ transactions, O(n*m) complexity.
- Improvement path: Memoize grouped stats object at component level, compute once per render not per account.

**Full Data Refetch on Every Mutation:**
- Problem: `fetchAll()` re-queries all transactions, categories, and accounts (3 separate requests) after each single transaction add/delete.
- Files: `src/store/useFinanceStore.js` (lines 27, 33)
- Cause: No optimistic updates or selective updates
- Improvement path:
  1. Implement local state update immediately
  2. Only fetch categories/accounts if they change
  3. Append new transaction to array instead of refetching

**Chart Data Recalculation:**
- Problem: `chartData` useMemo recalculates all 6-month data on every transaction change.
- Files: `src/pages/Dashboard.jsx` (lines 59-68)
- Cause: No memoization of month grouping object - creates new object every time
- Improvement path: Memoize month grouping, only rebuild if transactions actually change.

**Missing Pagination:**
- Problem: All transactions loaded at once. No pagination, virtualization, or lazy loading.
- Files: `src/pages/Transactions.jsx` (line 119), `src/pages/Dashboard.jsx` (line 70)
- Cause: Using `.slice(0, 6)` for "recent" but displaying all filtered transactions
- Impact: Will become slow with 10,000+ transactions
- Improvement path: Implement pagination or infinite scroll, virtualize list rendering.

**No Caching Strategy:**
- Problem: Each navigation back to Dashboard refetches all data due to missing dependency array in useEffect.
- Files: Every page component
- Cause: fetchAll() has no cache, called on every component mount
- Improvement path:
  1. Cache data in store with expiry
  2. Check if data is "fresh" before refetching
  3. Use stale-while-revalidate pattern

## Fragile Areas

**Zustand Store Has No Persistence:**
- Files: `src/store/useFinanceStore.js`
- Why fragile: All data lost on page refresh. User expects financial data to persist across sessions.
- Safe modification: Add zustand persist middleware, implement localStorage or IndexedDB hydration.
- Test coverage: Zero tests for store logic

**Hardcoded Account Type Mapping:**
- Files: `src/pages/Accounts.jsx` (lines 12-22)
- Why fragile: Icon and color mapping only works for exact name matches ('Efectivo', 'Banco', 'Tarjeta'). If account names don't match exactly, default Wallet icon is shown. Adding new account types requires code change.
- Safe modification: Move mapping to database, fetch icon/color with account data, implement fallback icon strategy.
- Test coverage: No tests

**Fixed 6-Month Chart Window:**
- Files: `src/pages/Dashboard.jsx` (line 67)
- Why fragile: `.slice(-6)` hardcoded. If user has less than 6 months of data, chart looks empty. Can't view older data. No way to change period.
- Safe modification: Add date range selector, implement infinite historical view.
- Test coverage: No tests for chart data logic

**Missing Error Boundary:**
- Files: `src/App.jsx`, all pages
- Why fragile: Single runtime error in any component crashes entire app with no fallback. No error logging.
- Safe modification: Add React ErrorBoundary wrapper in Layout, implement graceful error UI.
- Test coverage: Zero error handling tests

**Dialog Closing Logic:**
- Files: `src/pages/Transactions.jsx` (line 170)
- Why fragile: Dialog uses `onClose` prop but Dialog component also has onClick on backdrop. Can close in multiple ways, state gets confused if form data exists.
- Safe modification: Consolidate dialog closing, add dirty form detection.
- Test coverage: No tests

## Scaling Limits

**No Backend API Layer:**
- Current capacity: Limited to what Supabase client SDK can do. No middleware, no business logic layer.
- Limit: Cannot add server-side validation, rate limiting, audit logging, complex calculations.
- Scaling path: Build Next.js API routes or Express backend, move Supabase access to server-only.

**Single Zustand Store for All Data:**
- Current capacity: Works fine for 100-1000 transactions. Memory usage grows linearly.
- Limit: Refetching all data on every mutation becomes unbearable at 10,000+ transactions.
- Scaling path: Implement pagination in store, split into multiple stores (transactions vs. accounts), add server-side caching.

**No Database Indexing Strategy Visible:**
- Current capacity: Unknown - depends on Supabase RLS performance
- Limit: Queries on `account_id`, `date`, `type` without indexes will slow down significantly
- Scaling path: Add indexes on `account_id`, `user_id` (when added), `date`, `type` in Supabase migrations.

**Client-Side Filtering Only:**
- Current capacity: Works for <1000 transactions. Search filters all data in JavaScript.
- Limit: 10,000 transactions = 10,000 filter operations per keystroke
- Scaling path: Implement server-side search and filtering, add full-text search.

## Dependencies at Risk

**vite-plugin-pwa with No Service Worker Strategy:**
- Risk: PWA plugin enabled but no precaching strategy defined, no offline mode.
- Impact: App appears "offline-ready" but will crash when offline.
- Migration plan: Either remove PWA plugin or implement proper offline support with proper cache strategies.

**zustand Without Persist Plugin:**
- Risk: Popular state library but no built-in persistence. Data lost on refresh.
- Impact: User enters transactions, refreshes page, loses all data.
- Migration plan: Add `zustand/middleware/immer` and `zustand/middleware/persist`, implement hydration.

**recharts Dependency for Single Chart:**
- Risk: Large charting library imported for one chart component. Bundle size impact.
- Impact: Larger initial bundle, slower first paint on mobile.
- Migration plan: Replace with lightweight alternative (chart.js, tiny-bar-chart) or use SVG/Canvas directly.

**Missing Testing Framework:**
- Risk: No jest/vitest/testing-library config. No test infrastructure.
- Impact: Cannot catch regressions, refactoring is dangerous.
- Migration plan: Add vitest + @testing-library/react, write tests for store and components.

## Missing Critical Features

**No Backup/Export Functionality:**
- Problem: User financial data trapped in Supabase. No way to export as CSV, JSON, or PDF.
- Blocks: Data portability, tax reporting, offline analysis.

**No Category Management:**
- Problem: Categories are read-only. Users cannot create custom categories.
- Blocks: Users must use predefined categories (Efectivo, Banco, Tarjeta).

**No Account Management:**
- Problem: Accounts are read-only, cannot create or edit accounts.
- Blocks: Users stuck with seed data, cannot add new bank accounts or delete old ones.

**No Budget Alerts or Warnings:**
- Problem: App shows historical data only. No spending goals, alerts, or notifications.
- Blocks: Users cannot get warned about overspending.

**No Recurring Transactions:**
- Problem: Cannot set up automatic monthly transactions, must manually enter each time.
- Blocks: Users cannot automate salary, rent, subscriptions.

**No Multi-Currency Support:**
- Problem: All calculations assume ARS. Cannot switch currencies or convert between them.
- Blocks: Users with multiple currency accounts cannot properly track wealth.

**No Data Validation in Supabase:**
- Problem: Relying on client-side validation only. Anyone with API key can insert invalid data.
- Blocks: Data integrity cannot be guaranteed.

## Test Coverage Gaps

**Store Logic Untested:**
- What's not tested: `useFinanceStore` methods - `fetchAll()`, `addTransaction()`, `deleteTransaction()`, `updateAccountBalance()`.
- Files: `src/store/useFinanceStore.js`
- Risk: Store refactoring or bug fixes could break data flow without detection.
- Priority: High

**Component Integration Untested:**
- What's not tested: Component rendering, form submission, transaction deletion flow end-to-end.
- Files: `src/pages/Dashboard.jsx`, `src/pages/Transactions.jsx`, `src/pages/Accounts.jsx`
- Risk: UI bugs, form validation failures, navigation issues not caught.
- Priority: High

**Date Handling Untested:**
- What's not tested: Date parsing, month grouping, timezone handling in `getMonthName()` and chart data.
- Files: `src/pages/Dashboard.jsx`
- Risk: Date display bugs, timezone issues, off-by-one errors in month calculation.
- Priority: Medium

**Number Formatting Untested:**
- What's not tested: Currency formatting with `formatCurrency()`, Number coercion in calculations.
- Files: Multiple files
- Risk: Display bugs, incorrect calculations, NaN propagation.
- Priority: Medium

**Filter and Search Untested:**
- What's not tested: Search functionality, filter toggle, category-type filtering.
- Files: `src/pages/Transactions.jsx`
- Risk: Filters not working, showing wrong data, edge cases with empty state.
- Priority: Medium

**Responsive Design Untested:**
- What's not tested: Mobile layout, desktop layout, navigation switching, touch interactions.
- Files: `src/components/Layout.jsx`, all pages
- Risk: Layout breaking on different screen sizes, mobile unusable.
- Priority: Medium

---

*Concerns audit: 2026-04-05*
