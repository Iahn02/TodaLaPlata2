# Requisitos: TodaLaPlata

**Definido:** 2026-04-06
**Valor Central:** Cada usuario puede ver y controlar en tiempo real en qué está gastando su plata, con datos que son suyos y nadie más puede ver.

## Requisitos v1

### Autenticación y Seguridad

- [ ] **AUTH-01**: Usuario puede registrarse con email y password
- [ ] **AUTH-02**: Usuario recibe verificación de email después del registro
- [ ] **AUTH-03**: Usuario puede resetear password vía link de email
- [ ] **AUTH-04**: Usuario puede iniciar sesión con email y password
- [ ] **AUTH-05**: Sesión de usuario persiste después de refrescar la página
- [ ] **AUTH-06**: Usuario puede cerrar sesión desde cualquier página
- [ ] **AUTH-07**: Rutas protegidas redirigen a login si no está autenticado
- [ ] **AUTH-08**: Datos del usuario no son visibles por otros usuarios (RLS en Supabase)

### Gestión de Cuentas

- [ ] **ACCT-01**: Usuario puede crear una cuenta bancaria (nombre, tipo, moneda CLP/USD, saldo inicial)
- [ ] **ACCT-02**: Usuario puede ver lista de sus cuentas con balance y últimas transacciones
- [ ] **ACCT-03**: Usuario puede editar nombre y tipo de una cuenta existente
- [ ] **ACCT-04**: Usuario puede eliminar una cuenta vacía (sin transacciones)
- [ ] **ACCT-05**: Balance de cuenta se actualiza automáticamente al agregar transacciones
- [ ] **ACCT-06**: Sistema evita eliminar cuentas con transacciones (validación)

### Gestión de Categorías

- [ ] **CAT-01**: Usuario puede crear categoría personalizada (nombre, tipo: ingreso/gasto, icono/color opcional)
- [ ] **CAT-02**: Usuario puede ver lista de sus categorías agrupadas por tipo (ingreso/gasto)
- [ ] **CAT-03**: Usuario puede editar nombre y tipo de una categoría
- [ ] **CAT-04**: Usuario puede eliminar una categoría sin transacciones
- [ ] **CAT-05**: Las categorías de seed data están disponibles para todos los usuarios
- [ ] **CAT-06**: Sistema evita eliminar categorías con transacciones (validación)

### Gestión de Transacciones

- [ ] **TXN-01**: Usuario puede crear transacción con monto, fecha, categoría, cuenta, descripción
- [ ] **TXN-02**: Transacción se asigna automáticamente a la moneda de la cuenta (CLP o USD)
- [ ] **TXN-03**: Usuario puede editar transacción existente (monto, fecha, categoría, descripción, cuenta)
- [ ] **TXN-04**: Usuario puede eliminar transacción (con confirmación)
- [ ] **TXN-05**: Usuario puede ver lista de transacciones con filtro por cuenta/categoría/tipo
- [ ] **TXN-06**: Usuario puede buscar transacciones por descripción
- [ ] **TXN-07**: Transacciones se ordenan por fecha descendente (más recientes primero)
- [ ] **TXN-08**: Dashboard muestra transacciones recientes (últimas 6 movimientos)

### Dashboard y Reportes

- [ ] **DASH-01**: Dashboard muestra balance total en CLP y USD separado
- [ ] **DASH-02**: Dashboard muestra ingresos y gastos del mes actual
- [ ] **DASH-03**: Dashboard muestra gráfico de últimos 6 meses (ingresos/gastos)
- [ ] **DASH-04**: Dashboard muestra últimas 6 transacciones
- [ ] **DASH-05**: Todas las cifras se formatean en la moneda correcta (CLP con . separador, USD con $ y .00)

### Validación de Formularios y Manejo de Errores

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

### Rendimiento y UX

- [ ] **PERF-01**: useEffect sin dependencias se corrige (fetchAll solo en mount)
- [ ] **PERF-02**: Editar transacción no refetch todos los datos innecesariamente
- [ ] **PERF-03**: Formularios deshabilitan submit button mientras se guarda
- [ ] **PERF-04**: Loading states se muestran mientras cargan datos

### Soporte Multi-Moneda

- [ ] **CURR-01**: App soporta CLP (peso chileno) y USD (dólar)
- [ ] **CURR-02**: Cada cuenta tiene moneda asignada (no conversión automática)
- [ ] **CURR-03**: Transacciones heredan moneda de su cuenta
- [ ] **CURR-04**: Formateo de moneda respeta separadores locales (CLP: 1.000,00 o 1,000.00 según formato)

## Requisitos v2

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

## Fuera de Alcance

| Característica | Motivo |
|----------------|--------|
| Transferencias entre cuentas del usuario | Complejidad extra en v1; diferir a v2 |
| Transacciones compartidas con otros usuarios | Requiere permisos, diferir a v2 |
| App móvil nativa (iOS/Android) | Web + PWA es suficiente para v1 |
| Sincronización con bancos (API) | Muy complejo, requiere autenticación externa |
| Múltiples monedas con conversión automática | API de tasas externa, coste extra, diferir |
| TypeScript/TDD | Migración grande, hacer incremental post-v1 |
| Tests automatizados | Agregar post-v1 con mejor estabilidad |

## Trazabilidad

| Requisito | Fase | Categoría | Estado |
|-----------|------|-----------|--------|
| AUTH-01 | 1 | Autenticación y Seguridad | Pendiente |
| AUTH-02 | 1 | Autenticación y Seguridad | Pendiente |
| AUTH-03 | 1 | Autenticación y Seguridad | Pendiente |
| AUTH-04 | 1 | Autenticación y Seguridad | Pendiente |
| AUTH-05 | 2 | Autenticación y Seguridad | Pendiente |
| AUTH-06 | 2 | Autenticación y Seguridad | Pendiente |
| AUTH-07 | 2 | Autenticación y Seguridad | Pendiente |
| AUTH-08 | 2 | Autenticación y Seguridad | Pendiente |
| ACCT-01 | 3 | Gestión de Cuentas | Pendiente |
| ACCT-02 | 3 | Gestión de Cuentas | Pendiente |
| ACCT-03 | 3 | Gestión de Cuentas | Pendiente |
| ACCT-04 | 3 | Gestión de Cuentas | Pendiente |
| ACCT-05 | 2 | Gestión de Cuentas | Pendiente |
| ACCT-06 | 3 | Gestión de Cuentas | Pendiente |
| CAT-01 | 4 | Gestión de Categorías | Pendiente |
| CAT-02 | 4 | Gestión de Categorías | Pendiente |
| CAT-03 | 4 | Gestión de Categorías | Pendiente |
| CAT-04 | 4 | Gestión de Categorías | Pendiente |
| CAT-05 | 4 | Gestión de Categorías | Pendiente |
| CAT-06 | 4 | Gestión de Categorías | Pendiente |
| TXN-01 | 5 | Gestión de Transacciones | Pendiente |
| TXN-02 | 5 | Gestión de Transacciones | Pendiente |
| TXN-03 | 5 | Gestión de Transacciones | Pendiente |
| TXN-04 | 5 | Gestión de Transacciones | Pendiente |
| TXN-05 | 7 | Gestión de Transacciones | Pendiente |
| TXN-06 | 7 | Gestión de Transacciones | Pendiente |
| TXN-07 | 7 | Gestión de Transacciones | Pendiente |
| TXN-08 | 5 | Gestión de Transacciones | Pendiente |
| DASH-01 | 8 | Dashboard y Reportes | Pendiente |
| DASH-02 | 8 | Dashboard y Reportes | Pendiente |
| DASH-03 | 8 | Dashboard y Reportes | Pendiente |
| DASH-04 | 8 | Dashboard y Reportes | Pendiente |
| DASH-05 | 9 | Dashboard y Reportes | Pendiente |
| VAL-01 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| VAL-02 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| VAL-03 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| VAL-04 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| VAL-05 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| VAL-06 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| ERR-01 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| ERR-02 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| ERR-03 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| ERR-04 | 6 | Validación de Formularios y Manejo de Errores | Pendiente |
| PERF-01 | 9 | Rendimiento y UX | Pendiente |
| PERF-02 | 9 | Rendimiento y UX | Pendiente |
| PERF-03 | 9 | Rendimiento y UX | Pendiente |
| PERF-04 | 9 | Rendimiento y UX | Pendiente |
| CURR-01 | 9 | Soporte Multi-Moneda | Pendiente |
| CURR-02 | 9 | Soporte Multi-Moneda | Pendiente |
| CURR-03 | 9 | Soporte Multi-Moneda | Pendiente |
| CURR-04 | 9 | Soporte Multi-Moneda | Pendiente |

**Resumen**: 57/57 requisitos v1 mapeados a las fases 1-9

---

*Requisitos definidos: 2026-04-06*
*Última actualización: 2026-04-06 tras creación del roadmap*
