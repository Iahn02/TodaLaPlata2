# TodaLaPlata v1 Roadmap

**Status:** Approved
**Last Updated:** 2026-04-06
**Granularity:** Fine (9 phases)
**Coverage:** 57/57 v1 requirements mapped

---

## Phases

- [ ] **Phase 1: Supabase Auth Setup** - Multi-user authentication foundation with email verification and password reset
- [ ] **Phase 2: Protected Routes & User Isolation** - Secure routing, RLS policies, and per-user data isolation
- [ ] **Phase 3: Account Management CRUD** - Create, read, edit, delete bank accounts with balance tracking
- [ ] **Phase 4: Category Management CRUD** - Custom income/expense categories with seed data support
- [ ] **Phase 5: Transaction CRUD & Edit** - Create, read, edit, delete transactions with automatic currency assignment
- [ ] **Phase 6: Form Validation & Error Handling** - Inline validation, error messages, and user feedback throughout app
- [ ] **Phase 7: Search, Filter & Sort Transactions** - Advanced transaction discovery and ordering
- [ ] **Phase 8: Dashboard Refinements** - Dashboard metrics, monthly charts, and balance reporting
- [ ] **Phase 9: Multi-Currency Display & Performance** - Currency formatting, UX improvements, and optimization

---

## Phase Details

### Phase 1: Supabase Auth Setup
**Goal**: Users can securely register, log in, and manage password recovery via email

**Depends on**: None (foundation)

**Requirements**: AUTH-01, AUTH-02, AUTH-03, AUTH-04

**Success Criteria** (what must be TRUE):
1. User can register with email and password (validates format and strength)
2. User receives confirmation email after registration
3. User can reset forgotten password via email link
4. User can log in with email/password after registration

**Plans**: TBD

---

### Phase 2: Protected Routes & User Isolation
**Goal**: User sessions persist securely, routes protect authenticated content, and users see only their own data

**Depends on**: Phase 1

**Requirements**: AUTH-05, AUTH-06, AUTH-07, AUTH-08, ACCT-05

**Success Criteria** (what must be TRUE):
1. User remains logged in after browser refresh
2. User can log out from any page and is redirected to login
3. Unauthenticated user cannot access app pages (all routes protected)
4. User A cannot see User B's accounts, transactions, or categories (RLS enforced)
5. Supabase RLS policies are active for all tables (accounts, categories, transactions)

**Plans**: TBD
**UI hint**: yes

---

### Phase 3: Account Management CRUD
**Goal**: Users can create, view, edit, and delete their bank accounts with currency and balance tracking

**Depends on**: Phase 2

**Requirements**: ACCT-01, ACCT-02, ACCT-03, ACCT-04, ACCT-06

**Success Criteria** (what must be TRUE):
1. User can create account with name, type, currency (CLP/USD), and initial balance
2. User can view list of all accounts with current balance and type
3. User can edit account name and type
4. User can delete empty account (no error if no transactions)
5. User cannot delete account with transactions (error explains why)

**Plans**: TBD
**UI hint**: yes

---

### Phase 4: Category Management CRUD
**Goal**: Users can create, view, edit, and delete custom income/expense categories with proper validation

**Depends on**: Phase 2

**Requirements**: CAT-01, CAT-02, CAT-03, CAT-04, CAT-05, CAT-06

**Success Criteria** (what must be TRUE):
1. User can create custom category with name, type (income/gasto), optional icon/color
2. User can view categories grouped by type (ingresos vs gastos)
3. User can edit category name and type
4. User can delete empty category (no error if no transactions)
5. Seed data categories are available to all users
6. User cannot delete category with transactions (error explains why)

**Plans**: TBD
**UI hint**: yes

---

### Phase 5: Transaction CRUD & Edit
**Goal**: Users can create, view, edit, and delete transactions with automatic currency inheritance from account

**Depends on**: Phase 3, Phase 4

**Requirements**: TXN-01, TXN-02, TXN-03, TXN-04, TXN-08

**Success Criteria** (what must be TRUE):
1. User can create transaction with monto, fecha, categoría, cuenta, descripción
2. Transaction automatically inherits currency from selected account (CLP or USD)
3. User can edit existing transaction (monto, fecha, categoría, descripción, cuenta)
4. User can delete transaction with confirmation dialog
5. Recent 6 transactions display on dashboard without manual refresh

**Plans**: TBD
**UI hint**: yes

---

### Phase 6: Form Validation & Error Handling
**Goal**: User-friendly validation messages, error notifications, and operation feedback throughout the app

**Depends on**: Phase 5

**Requirements**: VAL-01, VAL-02, VAL-03, VAL-04, VAL-05, VAL-06, ERR-01, ERR-02, ERR-03, ERR-04

**Success Criteria** (what must be TRUE):
1. Empty required fields show inline validation error (email, password, monto, fecha)
2. Invalid email format shows validation error in signup/login
3. Password <8 characters shows validation error
4. Transaction monto <=0 shows validation error
5. Description >255 chars shows validation error
6. Operation errors (failed save, delete, etc.) display in toast/modal with details
7. Delete operation errors explain reason (e.g., "Cannot delete account with 5 transactions")
8. Login failures show specific error (email not found vs wrong password)

**Plans**: TBD
**UI hint**: yes

---

### Phase 7: Search, Filter & Sort Transactions
**Goal**: Users can discover transactions through search, filtering, and sorting for easy navigation

**Depends on**: Phase 5

**Requirements**: TXN-05, TXN-06, TXN-07

**Success Criteria** (what must be TRUE):
1. User can filter transactions by account
2. User can filter transactions by category
3. User can filter by transaction type (income/gasto)
4. User can search transactions by description text
5. Transactions display sorted by date (most recent first)
6. Filters and search can be combined

**Plans**: TBD
**UI hint**: yes

---

### Phase 8: Dashboard Refinements
**Goal**: Dashboard displays comprehensive financial overview with balances, monthly metrics, and charts

**Depends on**: Phase 5

**Requirements**: DASH-01, DASH-02, DASH-03, DASH-04

**Success Criteria** (what must be TRUE):
1. Dashboard shows total balance in CLP and USD separately
2. Dashboard shows current month's income and expense totals
3. Dashboard displays 6-month chart of income/expense trends
4. Dashboard shows last 6 transactions in order
5. All amounts properly formatted for their currency

**Plans**: TBD
**UI hint**: yes

---

### Phase 9: Multi-Currency Display & Performance
**Goal**: Consistent currency formatting, optimized UX, and performance refinements across the app

**Depends on**: Phase 8

**Requirements**: CURR-01, CURR-02, CURR-03, CURR-04, DASH-05, PERF-01, PERF-02, PERF-03, PERF-04

**Success Criteria** (what must be TRUE):
1. All CLP amounts formatted with proper separators (1.000 or 1,000 format)
2. All USD amounts show $ symbol and .00 decimals
3. Each transaction shows in its account's currency (no conversions)
4. Dashboard totals display both CLP and USD correctly formatted
5. useEffect dependency arrays fixed (fetchAll only on mount, no infinite loops)
6. Editing transaction doesn't trigger unnecessary data refetch
7. Form submit buttons disable while saving (showing loading state)
8. Loading states visible while data is being fetched

**Plans**: TBD
**UI hint**: yes

---

## Progress Tracking

| Phase | Goal | Requirements | Criteria | Status |
|-------|------|--------------|----------|--------|
| 1 | Supabase Auth | 4 | 4 | Not started |
| 2 | Protected Routes | 5 | 5 | Not started |
| 3 | Account CRUD | 5 | 5 | Not started |
| 4 | Category CRUD | 6 | 6 | Not started |
| 5 | Transaction CRUD | 5 | 5 | Not started |
| 6 | Form Validation | 10 | 8 | Not started |
| 7 | Search/Filter/Sort | 3 | 6 | Not started |
| 8 | Dashboard | 4 | 5 | Not started |
| 9 | Currency & Performance | 9 | 8 | Not started |

**Total v1 Coverage: 57/57 requirements**

---

## Dependency Graph

```
Phase 1: Auth Setup
    ↓
Phase 2: Protected Routes & RLS
    ↓
Phase 3: Account CRUD ← Phase 4: Category CRUD (parallel)
    ↓                      ↓
    └─────────Phase 5: Transaction CRUD
                ↓
        Phase 6: Validation & Errors (parallel with 7)
                ↓
        Phase 7: Search/Filter/Sort (parallel with 6)
                ↓
        Phase 8: Dashboard
                ↓
        Phase 9: Currency & Performance
```

---

## Notes

- Phases 3 and 4 can run in parallel after Phase 2
- Phases 6 and 7 can run in parallel with Phase 5
- Phases are sized for ~1 week of focused development each (solo developer)
- All phases assume incrementally usable app (vertical slices, not horizontal layers)
- Performance and currency formatting deferred to final phase for stability
