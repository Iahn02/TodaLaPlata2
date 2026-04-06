# Requirements: TodaLaPlata

**Defined:** 2026-04-06
**Core Value:** Cada usuario puede ver y controlar en tiempo real en qué está gastando su plata, con datos que son suyos y nadie más puede ver.

## v1 Requirements

### Authentication & Security

- [ ] **AUTH-01**: Usuario puede registrarse con email y password
- [ ] **AUTH-02**: Usuario recibe verificación de email después del registro
- [ ] **AUTH-03**: Usuario puede resetear password vía link de email
- [ ] **AUTH-04**: Usuario puede iniciar sesión con email y password
- [ ] **AUTH-05**: Sesión de usuario persiste después de refrescar la página
- [ ] **AUTH-06**: Usuario puede cerrar sesión desde cualquier página
- [ ] **AUTH-07**: Rutas protegidas redirigen a login si no está autenticado
- [ ] **AUTH-08**: Datos del usuario no son visibles por otros usuarios (RLS en Supabase)

### Account Management

- [ ] **ACCT-01**: Usuario puede crear una cuenta bancaria (nombre, tipo, moneda CLP/USD, saldo inicial)
- [ ] **ACCT-02**: Usuario puede ver lista de sus cuentas con balance y últimas transacciones
- [ ] **ACCT-03**: Usuario puede editar nombre y tipo de una cuenta existente
- [ ] **ACCT-04**: Usuario puede eliminar una cuenta vacía (sin transacciones)
- [ ] **ACCT-05**: Balance de cuenta se actualiza automáticamente al agregar transacciones
- [ ] **ACCT-06**: Sistema evita eliminar cuentas con transacciones (validación)

### Category Management

- [ ] **CAT-01**: Usuario puede crear categoría personalizada (nombre, tipo: ingreso/gasto, icono/color opcional)
- [ ] **CAT-02**: Usuario puede ver lista de sus categorías agrupadas por tipo (ingreso/gasto)
- [ ] **CAT-03**: Usuario puede editar nombre y tipo de una categoría
- [ ] **CAT-04**: Usuario puede eliminar una categoría sin transacciones
- [ ] **CAT-05**: Las categorías de seed data están disponibles para todos los usuarios
- [ ] **CAT-06**: Sistema evita eliminar categorías con transacciones (validación)

### Transaction Management

- [ ] **TXN-01**: Usuario puede crear transacción con monto, fecha, categoría, cuenta, descripción
- [ ] **TXN-02**: Transacción se asigna automáticamente a la moneda de la cuenta (CLP o USD)
- [ ] **TXN-03**: Usuario puede editar transacción existente (monto, fecha, categoría, descripción, cuenta)
- [ ] **TXN-04**: Usuario puede eliminar transacción (con confirmación)
- [ ] **TXN-05**: Usuario puede ver lista de transacciones con filtro por cuenta/categoría/tipo
- [ ] **TXN-06**: Usuario puede buscar transacciones por descripción
- [ ] **TXN-07**: Transacciones se ordenen por fecha descendente (más recientes primero)
- [ ] **TXN-08**: Dashboard muestra transacciones recientes (últimas 6 movimientos)

### Dashboard & Reporting

- [ ] **DASH-01**: Dashboard muestra balance total en CLP y USD separado
- [ ] **DASH-02**: Dashboard muestra ingresos y gastos del mes actual
- [ ] **DASH-03**: Dashboard muestra gráfico de últimos 6 meses (ingresos/gastos)
- [ ] **DASH-04**: Dashboard muestra últimas 6 transacciones
- [ ] **DASH-05**: Todas las cifras se formatean en la moneda correcta (CLP con . separador, USD con $ y .00)

### Form Validation & Error Handling

- [ ] **VAL-01**: Formularios validan que campos requeridos no sean vacíos (email, password, monto, fecha)
- [ ] **VAL-02**: Email debe ser formato válido en registro/login
- [ ] **VAL-03**: Password debe ser mínimo 8 caracteres en registro
- [ ] **VAL-04**: Monto de transacción debe ser > 0
- [ ] **VAL-05**: Descripción opcional no supera 255 caracteres
- [ ] **VAL-06**: Mensajes de validación aparecen inline en el formulario
- [ ] **ERR-01**: Errores de operación se muestran al usuario (toast o modal)
- [ ] **ERR-02**: Si una transacción falla, el usuario ve el error exacto
- [ ] **ERR-03**: Si una cuenta no se puede eliminar, se explica por qué (tiene transacciones)
- [ ] **ERR-04**: Login fallido muestra error específico (email no existe / password incorrecto)

### Performance & UX

- [ ] **PERF-01**: useEffect sin dependencias se corrige (fetchAll solo en mount)
- [ ] **PERF-02**: Editar transacción no refetch todos los datos innecesarios
- [ ] **PERF-03**: Formularios deshabilitan submit button mientras se guarda
- [ ] **PERF-04**: Loading states se muestran mientras cargan datos

### Multi-Currency Support

- [ ] **CURR-01**: App soporta CLP (peso chileno) y USD (dólar)
- [ ] **CURR-02**: Cada cuenta tiene moneda asignada (no conversión automática)
- [ ] **CURR-03**: Transacciones heredan moneda de su cuenta
- [ ] **CURR-04**: Formateo de moneda respeta separadores locales (CLP: 1.000,00 o 1,000.00 según formato)

## v2 Requirements

### Transacciones Recurrentes

- **RECUR-01**: Usuario puede crear transacción recurrente (ej: sueldo mensual)
- **RECUR-02**: Sistema genera transacciones automáticamente según frecuencia
- **RECUR-03**: Usuario puede pausar o editar transacción recurrente

### Presupuestos & Metas

- **BUDGET-01**: Usuario puede establecer presupuesto por categoría (ej: $100k en comida/mes)
- **BUDGET-02**: App avisa cuando se gasta el presupuesto (50%, 75%, 100%)
- **BUDGET-03**: Dashboard muestra progreso de presupuestos
- **GOAL-01**: Usuario puede crear meta de ahorro (ej: $1M en 6 meses)
- **GOAL-02**: Dashboard muestra progreso hacia metas

### Reportes & Exportación

- **REPORT-01**: Usuario puede ver reporte de gastos por categoría (tabla)
- **REPORT-02**: Usuario puede exportar transacciones a CSV
- **REPORT-03**: Usuario puede exportar estado de cuentas a PDF
- **REPORT-04**: Reportes se pueden filtrar por fecha

### PWA Offline

- **PWA-01**: App funciona offline (lectura de datos cacheados)
- **PWA-02**: Cambios offline se sincronizan cuando hay conexión
- **PWA-03**: App se instala en el phone desde el navegador

### Multi-Moneda Avanzada

- **MULTI-01**: Usuario puede consultar tasa de cambio CLP/USD
- **MULTI-02**: Dashboard muestra balance total convertido a una moneda base
- **MULTI-03**: Reportes pueden comparar gastos entre monedas

## Out of Scope

| Feature | Reason |
|---------|--------|
| Transferencias entre cuentas del usuario | Complejidad extra en v1; diferir a v2 |
| Transacciones compartidas con otros usuarios | Requiere permisos, diferir a v2 |
| Mobile app nativa (iOS/Android) | Web + PWA es suficiente para v1 |
| Sincronización con bancos (API) | Muy complejo, requiere autenticación externa |
| Múltiples monedas con conversión automática | API de tasas externa, coste extra, diferir |
| TypeScript/TDD | Migración grande, hacer incremental post-v1 |
| Tests automatizados | Agregar post-v1 con mejor estabilidad |

## Traceability

| Requirement | Phase | Category | Status |
|-------------|-------|----------|--------|
| AUTH-01 | 1 | Authentication & Security | Pending |
| AUTH-02 | 1 | Authentication & Security | Pending |
| AUTH-03 | 1 | Authentication & Security | Pending |
| AUTH-04 | 1 | Authentication & Security | Pending |
| AUTH-05 | 2 | Authentication & Security | Pending |
| AUTH-06 | 2 | Authentication & Security | Pending |
| AUTH-07 | 2 | Authentication & Security | Pending |
| AUTH-08 | 2 | Authentication & Security | Pending |
| ACCT-01 | 3 | Account Management | Pending |
| ACCT-02 | 3 | Account Management | Pending |
| ACCT-03 | 3 | Account Management | Pending |
| ACCT-04 | 3 | Account Management | Pending |
| ACCT-05 | 2 | Account Management | Pending |
| ACCT-06 | 3 | Account Management | Pending |
| CAT-01 | 4 | Category Management | Pending |
| CAT-02 | 4 | Category Management | Pending |
| CAT-03 | 4 | Category Management | Pending |
| CAT-04 | 4 | Category Management | Pending |
| CAT-05 | 4 | Category Management | Pending |
| CAT-06 | 4 | Category Management | Pending |
| TXN-01 | 5 | Transaction Management | Pending |
| TXN-02 | 5 | Transaction Management | Pending |
| TXN-03 | 5 | Transaction Management | Pending |
| TXN-04 | 5 | Transaction Management | Pending |
| TXN-05 | 7 | Transaction Management | Pending |
| TXN-06 | 7 | Transaction Management | Pending |
| TXN-07 | 7 | Transaction Management | Pending |
| TXN-08 | 5 | Transaction Management | Pending |
| DASH-01 | 8 | Dashboard & Reporting | Pending |
| DASH-02 | 8 | Dashboard & Reporting | Pending |
| DASH-03 | 8 | Dashboard & Reporting | Pending |
| DASH-04 | 8 | Dashboard & Reporting | Pending |
| DASH-05 | 9 | Dashboard & Reporting | Pending |
| VAL-01 | 6 | Form Validation & Error Handling | Pending |
| VAL-02 | 6 | Form Validation & Error Handling | Pending |
| VAL-03 | 6 | Form Validation & Error Handling | Pending |
| VAL-04 | 6 | Form Validation & Error Handling | Pending |
| VAL-05 | 6 | Form Validation & Error Handling | Pending |
| VAL-06 | 6 | Form Validation & Error Handling | Pending |
| ERR-01 | 6 | Form Validation & Error Handling | Pending |
| ERR-02 | 6 | Form Validation & Error Handling | Pending |
| ERR-03 | 6 | Form Validation & Error Handling | Pending |
| ERR-04 | 6 | Form Validation & Error Handling | Pending |
| PERF-01 | 9 | Performance & UX | Pending |
| PERF-02 | 9 | Performance & UX | Pending |
| PERF-03 | 9 | Performance & UX | Pending |
| PERF-04 | 9 | Performance & UX | Pending |
| CURR-01 | 9 | Multi-Currency Support | Pending |
| CURR-02 | 9 | Multi-Currency Support | Pending |
| CURR-03 | 9 | Multi-Currency Support | Pending |
| CURR-04 | 9 | Multi-Currency Support | Pending |

**Summary**: 57/57 v1 requirements mapped to phases 1-9

---

*Requirements defined: 2026-04-06*
*Last updated: 2026-04-06 after roadmap creation*
