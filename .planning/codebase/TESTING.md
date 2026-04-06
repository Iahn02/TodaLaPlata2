# Patrones de Testing

**Fecha de Análisis:** 2026-04-05

## Framework de Testing

**Runner:**
- No detectado - sin test runner configurado
- Los scripts de package.json contienen solo: `dev`, `build`, `lint`, `preview`

**Librería de Aserciones:**
- No detectada

**Comandos de Ejecución:**
```bash
npm run lint              # Ejecutar ESLint
npm run dev              # Servidor de desarrollo
npm run build            # Build de producción
npm run preview          # Previsualizar la app compilada
```

## Organización de Archivos de Test

**Ubicación:**
- Sin archivos de test en el directorio fuente
- Solo los node_modules contienen archivos de test

**Nomenclatura:**
- N/A - testing no implementado

**Estructura:**
- N/A - sin archivos de test presentes

## Estructura de Tests

**Organización de Suites:**
- N/A - sin framework de testing configurado

**Patrones:**
- N/A

## Mocking

**Framework:** No aplica

**Patrones:**
- N/A - sin suite de tests

**Qué Mockear:**
- El cliente Supabase (`@supabase/supabase-js`) se mockearía en tests unitarios
- El estado del store necesitaría implementación mock para tests de componentes
- Métodos de useFinanceStore (`fetchAll`, `addTransaction`, `deleteTransaction`, etc.)

**Qué NO Mockear:**
- Funciones utilitarias como `formatCurrency()`, `cn()` deben testearse directamente
- Lógica de cálculo en `Dashboard.jsx` (cálculos de useMemo)

## Fixtures y Factories

**Datos de Test:**
- N/A - sin patrones de test establecidos

**Ubicación:**
- N/A

## Cobertura

**Requisitos:** No aplicados - sin configuración

**Ver Cobertura:**
- N/A

## Tipos de Tests

**Tests Unitarios:**
- No implementados
- Candidatos: funciones utilitarias (`formatCurrency`, `cn`, `getMonthName`, `getAccountStats`)

**Tests de Integración:**
- No implementados
- Probarían: Store Zustand con Supabase, envío de formularios, flujo de datos

**Tests E2E:**
- No implementados
- Frameworks candidatos: Cypress, Playwright
- Escenarios: flujos de usuario (agregar transacción, eliminar transacción, ver reportes)

## Patrones de Test Comunes a Establecer

**Para Funciones Utilitarias:**
```javascript
// Ejemplo: testing de formatCurrency
// Debe manejar: números positivos/negativos, cero, precisión decimal (locale ARS)
function testFormatCurrency() {
  assert.equal(formatCurrency(1000), '$1.000')
  assert.equal(formatCurrency(-500), '-$500')
  assert.equal(formatCurrency(0), '$0')
}
```

**Para Métodos del Store:**
```javascript
// Patrón: Mockear respuestas de Supabase
// Estructura del test: arrange (configurar mock), act (llamar store), assert (verificar estado)
// Ejemplo: testear que fetchAll establece el estado de carga y actualiza transactions
```

**Para Componentes React:**
```javascript
// Patrón: Renderizar con proveedor de store mock
// Test: envío de formulario con datos válidos/inválidos
// Test: estados vacíos, estados de carga, estados de error
// Test: interacciones de usuario (clic, cambio de input, envío de formulario)
```

**Para Operaciones Asíncronas:**
```javascript
// Patrón: Manejar operaciones basadas en promesas
// El código actual usa: async/await con desestructuración de objeto de error
// Ejemplo: testear que addTransaction refresca la lista en caso de éxito
```

## Brechas de Testing

**Áreas Críticas Sin Cobertura:**
- Store Zustand (`useFinanceStore.js`): obtención de datos, actualizaciones de estado, manejo de errores
- Envío de formulario en `Transactions.jsx`: validación, transformación de datos, casos de error
- Cálculos de datos en `Dashboard.jsx`: agregaciones mensuales, lógica de filtrado
- Estadísticas de cuentas en `Accounts.jsx`: filtrado de transacciones y suma
- Manejo de fecha/locale: `formatCurrency()`, `getMonthName()`, formateo de fechas

**Prioridad Media:**
- Navegación y enrutamiento (`Layout.jsx`, `App.jsx`)
- Variantes y estados de componentes UI (`Button.jsx`, `Input.jsx`, `Dialog.jsx`)
- Renderizado condicional y casos borde

**Prioridad Baja:**
- Estilos y regresión visual (requeriría herramienta de testing visual)
- Comportamiento responsivo (requeriría testing en dispositivos)

## Configuración de Testing Recomendada

**Fase 1: Base de Tests Unitarios**
- Instalar: `vitest` (más rápido que Jest para proyectos Vite)
- Testear utilidades primero: `formatCurrency()`, `getMonthName()`, `cn()`
- Crear directorio de tests: `src/__tests__/`

**Fase 2: Testing del Store**
- Mockear el cliente Supabase
- Testear métodos del store: `fetchAll()`, `addTransaction()`, `deleteTransaction()`, `updateAccountBalance()`
- Testear estados de carga/error

**Fase 3: Testing de Componentes**
- Instalar: `@testing-library/react`, `@testing-library/user-event`
- Testear componentes de página: `Dashboard`, `Transactions`, `Accounts`
- Foco en: interacciones de usuario, renderizado condicional, visualización de datos

**Fase 4: Testing de Integración**
- Testear flujos de usuario completos
- Ejemplo: agregar transacción → store se actualiza → UI refleja el cambio
- Testear con instancia real de Supabase (DB de test separada)

---

*Análisis de testing: 2026-04-05*
