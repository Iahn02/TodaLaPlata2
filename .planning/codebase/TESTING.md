# Testing Patterns

**Analysis Date:** 2026-04-05

## Test Framework

**Runner:**
- Not detected - no test runner configured
- Package.json scripts contain only: `dev`, `build`, `lint`, `preview`

**Assertion Library:**
- Not detected

**Run Commands:**
```bash
npm run lint              # Run ESLint
npm run dev              # Development server
npm run build            # Production build
npm run preview          # Preview built app
```

## Test File Organization

**Location:**
- No test files found in source directory
- Only Node modules contain test files

**Naming:**
- N/A - testing not implemented

**Structure:**
- N/A - no test files present

## Test Structure

**Suite Organization:**
- N/A - no test framework configured

**Patterns:**
- N/A

## Mocking

**Framework:** Not applicable

**Patterns:**
- N/A - no test suite

**What to Mock:**
- Supabase client (`@supabase/supabase-js`) would be mocked in unit tests
- Store state would need mock implementation for component tests
- useFinanceStore methods (`fetchAll`, `addTransaction`, `deleteTransaction`, etc.)

**What NOT to Mock:**
- Utility functions like `formatCurrency()`, `cn()` should be tested directly
- Calculation logic in `Dashboard.jsx` (useMemo calculations)

## Fixtures and Factories

**Test Data:**
- N/A - no test patterns established

**Location:**
- N/A

## Coverage

**Requirements:** Not enforced - no configuration

**View Coverage:**
- N/A

## Test Types

**Unit Tests:**
- Not implemented
- Candidates: utility functions (`formatCurrency`, `cn`, `getMonthName`, `getAccountStats`)

**Integration Tests:**
- Not implemented
- Would test: Zustand store with Supabase, form submission, data flow

**E2E Tests:**
- Not implemented
- Framework candidates: Cypress, Playwright
- Scenarios: user flows (add transaction, delete transaction, view reports)

## Common Test Patterns to Establish

**For Utility Functions:**
```javascript
// Example: formatCurrency testing
// Should handle: positive/negative numbers, zero, decimal precision (ARS locale)
function testFormatCurrency() {
  assert.equal(formatCurrency(1000), '$1.000')
  assert.equal(formatCurrency(-500), '-$500')
  assert.equal(formatCurrency(0), '$0')
}
```

**For Store Methods:**
```javascript
// Pattern: Mock Supabase responses
// Test structure: arrange (setup mock), act (call store), assert (check state)
// Example: test that fetchAll sets loading state and updates transactions
```

**For React Components:**
```javascript
// Pattern: Render with mock store provider
// Test: form submission with valid/invalid data
// Test: empty states, loading states, error states
// Test: user interactions (click, input change, form submission)
```

**For Async Operations:**
```javascript
// Pattern: Handle promise-based operations
// Current code uses: async/await with error object destructuring
// Example: test that addTransaction refreshes list on success
```

## Testing Gaps

**Critical Areas Without Coverage:**
- Zustand store (`useFinanceStore.js`): fetching, state updates, error handling
- Form submission in `Transactions.jsx`: validation, data transformation, error cases
- Data calculations in `Dashboard.jsx`: monthly aggregations, filtering logic
- Account statistics in `Accounts.jsx`: transaction filtering and summation
- Date/locale handling: `formatCurrency()`, `getMonthName()`, date formatting

**Medium Priority:**
- Navigation and routing (`Layout.jsx`, `App.jsx`)
- UI component variants and states (`Button.jsx`, `Input.jsx`, `Dialog.jsx`)
- Conditional rendering and edge cases

**Low Priority:**
- Styling and visual regression (would need visual testing tool)
- Responsive behavior (would need device testing)

## Recommended Testing Setup

**Phase 1: Unit Testing Foundation**
- Install: `vitest` (faster than Jest for Vite projects)
- Test utilities first: `formatCurrency()`, `getMonthName()`, `cn()`
- Create test directory: `src/__tests__/`

**Phase 2: Store Testing**
- Mock Supabase client
- Test store methods: `fetchAll()`, `addTransaction()`, `deleteTransaction()`, `updateAccountBalance()`
- Test loading/error states

**Phase 3: Component Testing**
- Install: `@testing-library/react`, `@testing-library/user-event`
- Test page components: `Dashboard`, `Transactions`, `Accounts`
- Focus on: user interactions, conditional rendering, data display

**Phase 4: Integration Testing**
- Test complete user flows
- Example: add transaction → store updates → UI reflects change
- Test with real Supabase instance (separate test DB)

---

*Testing analysis: 2026-04-05*
