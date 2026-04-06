# Preocupaciones del Codebase

**Fecha de Análisis:** 2026-04-05

## Deuda Técnica

**Manejo de Errores No Implementado:**
- Problema: Los métodos del store retornan `{ error }` pero los errores nunca se muestran a los usuarios. Las operaciones fallidas continúan silenciosamente.
- Archivos: `src/store/useFinanceStore.js`, `src/pages/Transactions.jsx`
- Impacto: Los usuarios no pueden saber cuándo falla la creación o eliminación de transacciones. Pueden ocurrir inconsistencias de datos sin notificación.
- Solución: Agregar estado de error al store, mostrar toast/modal de error en los componentes UI, validar respuestas antes de actualizar el estado.

**Validación de Input Faltante:**
- Problema: El envío del formulario valida solo que monto y fecha estén presentes (`if (!form.amount || !form.date)`), pero no valida monto > 0, formato de fecha, o tipo numérico antes de parsear.
- Archivos: `src/pages/Transactions.jsx` (línea 46)
- Impacto: Transacciones inválidas (montos negativos, fechas malformadas) podrían guardarse en la base de datos. El usuario puede ingresar "abc" en el campo monto y parseFloat retorna NaN.
- Solución: Agregar validación del lado del cliente antes del envío, implementar validación del lado del servidor en Supabase, establecer atributos `step="0.01" min="0"` correctamente en el input (ya están presentes pero no se aplican).

**Sin Estado de Carga para Operaciones Asíncronas:**
- Problema: `fetchAll()` llamado sin dependencia en useEffect (líneas 34-36 en Dashboard/Transactions/Accounts). El array de dependencias faltante causa re-fetch en cada render.
- Archivos: `src/pages/Dashboard.jsx` (línea 36), `src/pages/Transactions.jsx` (línea 34), `src/pages/Accounts.jsx` (línea 27)
- Impacto: Posibles loops infinitos de fetch, degradación del rendimiento de red, consultas innecesarias a la base de datos.
- Solución: Agregar array de dependencias vacío `[]` al useEffect para fetchear solo en el mount.

**Patrón Ineficiente de Refresco de Estado:**
- Problema: Cada mutación (`addTransaction`, `deleteTransaction`, `updateAccountBalance`) refetchea TODOS los datos en lugar de hacer actualizaciones optimistas.
- Archivos: `src/store/useFinanceStore.js` (líneas 10-16, 27, 33, 43)
- Impacto: Retroalimentación UI lenta, alto uso de red, mala UX especialmente en móvil o conexiones lentas. Las transacciones tardan varios segundos en aparecer/desaparecer.
- Solución: Implementar actualizaciones optimistas - actualizar el estado local inmediatamente, revertir en caso de error. Solo hacer refetch completo si es necesario.

**Type Safety Completamente Ausente:**
- Problema: El codebase usa `.jsx` pero sin TypeScript. Sin validación de props, sin hints de tipo para el store Zustand.
- Archivos: Todo el codebase
- Impacto: Errores de runtime no detectados, errores de refactoring, autocompletado del IDE faltante, brechas de validación de datos.
- Solución: Migrar a `.tsx`, agregar PropTypes como mínimo, o agregar TypeScript y configuración de tsconfig.

## Bugs Conocidos

**Manejo Inconsistente de Strings de Fecha:**
- Síntomas: Posibles problemas de offset de zona horaria al parsear fechas. `T00:00:00` agregado manualmente a strings de fecha.
- Archivos: `src/pages/Dashboard.jsx` (líneas 16, 44, 206), `src/pages/Transactions.jsx` (línea 139), `src/pages/Accounts.jsx` (línea 29)
- Disparador: Ver transacciones en una zona horaria diferente a donde se crearon podría mostrar fechas incorrectas.
- Workaround: Ninguno - integridad de datos en riesgo. Almacenar fechas como strings ISO con información de zona horaria explícita.

**Confirmación de Eliminación Suave Usa Diálogo `confirm()` del Navegador:**
- Síntomas: Diálogo de confirmación nativo del navegador (sin estilos, discordante).
- Archivos: `src/pages/Transactions.jsx` (línea 61)
- Disparador: El usuario hace clic en el botón eliminar
- Workaround: Ninguno. UX inconsistente con el diseño de la app.
- Solución: Reemplazar con modal personalizado que coincida con el diseño de la app, agregar opción de deshacer.

**Coerción de Números en Cálculos:**
- Síntomas: `Number(t.amount)` llamado en todas partes, pero la base de datos puede almacenar como strings. Sin validación del esquema de la base de datos.
- Archivos: `src/pages/Dashboard.jsx` (líneas 49, 53, 57, 64, 65, 84, 94), `src/pages/Accounts.jsx` (líneas 29, 33, 34, 84, 94)
- Disparador: Si la base de datos almacena montos como texto en lugar de numérico, los cálculos fallan silenciosamente o muestran NaN.
- Workaround: Ninguno - requiere verificación del esquema de la base de datos.

## Consideraciones de Seguridad

**Credenciales de Supabase Expuestas:**
- Riesgo: La clave anónima visible en el archivo de entorno y el código fuente. Cualquier usuario puede ver la clave en DevTools del navegador y hacer llamadas API no autorizadas a Supabase con acceso total al rol anónimo.
- Archivos: `src/lib/supabase/client.js`, `.env.local`
- Mitigación actual: Se asumen políticas RLS (Row-Level Security) de Supabase pero no están verificadas en el código.
- Recomendaciones:
  1. Implementar políticas RLS en Supabase para restringir el acceso a datos por usuario
  2. Usar session/user ID en las consultas para aplicar la propiedad
  3. Nunca asumir que la clave anónima es "segura" - siempre usar políticas RLS
  4. Agregar `.env.local` al `.gitignore` explícitamente (verificar si está presente)

**Sin Sistema de Autenticación Implementado:**
- Riesgo: Cualquiera puede acceder a todas las cuentas y transacciones. Sin login de usuario, sin gestión de sesión, sin aislamiento de usuario.
- Archivos: Toda la app - falta `src/lib/auth`, faltan verificaciones de auth en el store, falta user ID en el modelo de datos
- Mitigación actual: Ninguna
- Recomendaciones:
  1. Implementar Supabase Auth con email/password u OAuth
  2. Agregar estado de auth al store (currentUser)
  3. Filtrar todas las consultas por ID del usuario actual
  4. Proteger rutas sensibles con guard de auth
  5. Almacenar user_id en todos los registros financieros

**Sin Sanitización de Input:**
- Riesgo: La descripción y nombres de categorías del input del usuario se muestran directamente en el DOM sin escapar.
- Archivos: `src/pages/Dashboard.jsx` (línea 203), `src/pages/Transactions.jsx` (línea 136), visualización de `t.description` y nombres de categorías
- Mitigación actual: React auto-escapa por defecto, pero HTML personalizado en estilos inline del dialog podría ser vulnerable
- Recomendaciones: Mantener la protección XSS por defecto de React, validar la longitud del input de descripción (máx 255 chars), evitar dangerouslySetInnerHTML.

**Datos Sin Encriptar en Tránsito:**
- Riesgo: Depende completamente de HTTPS provisto por Supabase. Sin encriptación adicional para datos financieros sensibles.
- Mitigación actual: HTTPS provisto por Supabase (verificar en producción)
- Recomendaciones:
  1. Asegurar solo conexiones HTTPS (sin fallback a HTTP)
  2. Considerar encriptación E2E para campos sensibles si es necesario
  3. Agregar headers CSP para prevenir ataques MITM

**Clic en Backdrop del Diálogo Cierra el Modal Sin Confirmación:**
- Riesgo: El usuario puede cerrar accidentalmente el diálogo de transacción haciendo clic fuera, perdiendo datos del formulario.
- Archivos: `src/components/ui/dialog.jsx` (línea 10)
- Mitigación actual: Ninguna
- Recomendaciones: Agregar confirmación si el formulario tiene cambios sin guardar, o deshabilitar el cierre por backdrop mientras el formulario está sucio.

## Cuellos de Botella de Rendimiento

**Patrón N+1 en Estadísticas de Cuentas:**
- Problema: `getAccountStats()` llamado en un loop map, cada iteración filtra todo el array de transacciones.
- Archivos: `src/pages/Accounts.jsx` (líneas 31-36, 104)
- Causa: La función re-filtra todas las transacciones para cada cuenta. Con 1000+ transacciones, complejidad O(n*m).
- Mejora: Memoizar el objeto de estadísticas agrupadas a nivel de componente, calcular una vez por render no por cuenta.

**Refetch Completo de Datos en Cada Mutación:**
- Problema: `fetchAll()` re-consulta todas las transacciones, categorías y cuentas (3 solicitudes separadas) después de cada transacción individual agregada/eliminada.
- Archivos: `src/store/useFinanceStore.js` (líneas 27, 33)
- Causa: Sin actualizaciones optimistas ni actualizaciones selectivas
- Mejora:
  1. Implementar actualización del estado local inmediatamente
  2. Solo fetchear categorías/cuentas si cambian
  3. Agregar nueva transacción al array en lugar de refetchear

**Recálculo de Datos del Gráfico:**
- Problema: `chartData` useMemo recalcula todos los datos de 6 meses en cada cambio de transacción.
- Archivos: `src/pages/Dashboard.jsx` (líneas 59-68)
- Causa: Sin memoización del objeto de agrupación mensual - crea nuevo objeto cada vez
- Mejora: Memoizar la agrupación mensual, reconstruir solo si las transacciones realmente cambian.

**Sin Paginación:**
- Problema: Todas las transacciones se cargan de una vez. Sin paginación, virtualización o carga diferida.
- Archivos: `src/pages/Transactions.jsx` (línea 119), `src/pages/Dashboard.jsx` (línea 70)
- Causa: Usando `.slice(0, 6)` para "recientes" pero mostrando todas las transacciones filtradas
- Impacto: Se volverá lento con 10.000+ transacciones
- Mejora: Implementar paginación o scroll infinito, virtualizar el renderizado de listas.

**Sin Estrategia de Caché:**
- Problema: Cada navegación de regreso al Dashboard refetchea todos los datos debido al array de dependencias faltante en useEffect.
- Archivos: Todos los componentes de página
- Causa: fetchAll() sin caché, llamado en cada mount de componente
- Mejora:
  1. Cachear datos en el store con expiración
  2. Verificar si los datos son "frescos" antes de refetchear
  3. Usar el patrón stale-while-revalidate

## Áreas Frágiles

**Store Zustand Sin Persistencia:**
- Archivos: `src/store/useFinanceStore.js`
- Por qué es frágil: Todos los datos se pierden al refrescar la página. El usuario espera que los datos financieros persistan entre sesiones.
- Modificación segura: Agregar persist middleware de zustand, implementar hidratación con localStorage o IndexedDB.
- Cobertura de tests: Sin tests para la lógica del store

**Mapeo de Tipo de Cuenta Hardcodeado:**
- Archivos: `src/pages/Accounts.jsx` (líneas 12-22)
- Por qué es frágil: El mapeo de íconos y colores solo funciona para coincidencias exactas de nombre ('Efectivo', 'Banco', 'Tarjeta'). Si los nombres de cuenta no coinciden exactamente, se muestra el ícono Wallet por defecto. Agregar nuevos tipos de cuenta requiere cambio de código.
- Modificación segura: Mover el mapeo a la base de datos, obtener ícono/color con los datos de la cuenta, implementar estrategia de ícono fallback.
- Cobertura de tests: Sin tests

**Ventana de Gráfico Fija de 6 Meses:**
- Archivos: `src/pages/Dashboard.jsx` (línea 67)
- Por qué es frágil: `.slice(-6)` hardcodeado. Si el usuario tiene menos de 6 meses de datos, el gráfico se ve vacío. No se pueden ver datos más antiguos. Sin forma de cambiar el período.
- Modificación segura: Agregar selector de rango de fechas, implementar vista histórica infinita.
- Cobertura de tests: Sin tests para la lógica de datos del gráfico

**Error Boundary Faltante:**
- Archivos: `src/App.jsx`, todas las páginas
- Por qué es frágil: Un error de runtime en cualquier componente bloquea toda la app sin fallback. Sin logging de errores.
- Modificación segura: Agregar wrapper React ErrorBoundary en Layout, implementar UI de error elegante.
- Cobertura de tests: Sin tests de manejo de errores

**Lógica de Cierre del Diálogo:**
- Archivos: `src/pages/Transactions.jsx` (línea 170)
- Por qué es frágil: El diálogo usa prop `onClose` pero el componente Dialog también tiene onClick en el backdrop. Puede cerrarse de múltiples formas, el estado se confunde si existen datos del formulario.
- Modificación segura: Consolidar el cierre del diálogo, agregar detección de formulario sucio.
- Cobertura de tests: Sin tests

## Límites de Escalabilidad

**Sin Capa de API Backend:**
- Capacidad actual: Limitada a lo que el SDK cliente de Supabase puede hacer. Sin middleware, sin capa de lógica de negocio.
- Límite: No se puede agregar validación del lado del servidor, rate limiting, logging de auditoría, cálculos complejos.
- Camino de escalado: Construir rutas de API en Next.js o backend Express, mover el acceso a Supabase solo al servidor.

**Store Zustand Único para Todos los Datos:**
- Capacidad actual: Funciona bien para 100-1000 transacciones. El uso de memoria crece linealmente.
- Límite: Refetchear todos los datos en cada mutación se vuelve insoportable con 10.000+ transacciones.
- Camino de escalado: Implementar paginación en el store, dividir en múltiples stores (transacciones vs. cuentas), agregar caché del lado del servidor.

**Sin Estrategia de Indexación de Base de Datos Visible:**
- Capacidad actual: Desconocida - depende del rendimiento RLS de Supabase
- Límite: Las consultas en `account_id`, `date`, `type` sin índices se volverán significativamente más lentas
- Camino de escalado: Agregar índices en `account_id`, `user_id` (cuando se agregue), `date`, `type` en las migraciones de Supabase.

**Solo Filtrado del Lado del Cliente:**
- Capacidad actual: Funciona para <1000 transacciones. Los filtros de búsqueda procesan todos los datos en JavaScript.
- Límite: 10.000 transacciones = 10.000 operaciones de filtro por pulsación de tecla
- Camino de escalado: Implementar búsqueda y filtrado del lado del servidor, agregar búsqueda full-text.

## Dependencias en Riesgo

**vite-plugin-pwa Sin Estrategia de Service Worker:**
- Riesgo: Plugin PWA habilitado pero sin estrategia de precaching definida, sin modo offline.
- Impacto: La app parece "lista para offline" pero fallará cuando esté offline.
- Plan de migración: Ya sea eliminar el plugin PWA o implementar soporte offline adecuado con estrategias de caché apropiadas.

**zustand Sin Plugin de Persistencia:**
- Riesgo: Librería de estado popular pero sin persistencia integrada. Los datos se pierden al refrescar.
- Impacto: El usuario ingresa transacciones, refresca la página, pierde todos los datos.
- Plan de migración: Agregar `zustand/middleware/immer` y `zustand/middleware/persist`, implementar hidratación.

**Dependencia de recharts para un Solo Gráfico:**
- Riesgo: Gran librería de gráficos importada para un único componente de gráfico. Impacto en el tamaño del bundle.
- Impacto: Bundle inicial más grande, primer paint más lento en móvil.
- Plan de migración: Reemplazar con alternativa ligera (chart.js, tiny-bar-chart) o usar SVG/Canvas directamente.

**Framework de Testing Faltante:**
- Riesgo: Sin configuración de jest/vitest/testing-library. Sin infraestructura de testing.
- Impacto: No se pueden detectar regresiones, el refactoring es peligroso.
- Plan de migración: Agregar vitest + @testing-library/react, escribir tests para el store y los componentes.

## Características Críticas Faltantes

**Sin Funcionalidad de Backup/Exportación:**
- Problema: Los datos financieros del usuario atrapados en Supabase. Sin forma de exportar como CSV, JSON o PDF.
- Bloquea: Portabilidad de datos, reportes de impuestos, análisis offline.

**Sin Gestión de Categorías:**
- Problema: Las categorías son de solo lectura. Los usuarios no pueden crear categorías personalizadas.
- Bloquea: Los usuarios deben usar categorías predefinidas (Efectivo, Banco, Tarjeta).

**Sin Gestión de Cuentas:**
- Problema: Las cuentas son de solo lectura, no se pueden crear ni editar.
- Bloquea: Los usuarios atascados con seed data, no pueden agregar nuevas cuentas bancarias ni eliminar las antiguas.

**Sin Alertas ni Advertencias de Presupuesto:**
- Problema: La app muestra solo datos históricos. Sin metas de gasto, alertas ni notificaciones.
- Bloquea: Los usuarios no pueden recibir advertencias sobre gastos excesivos.

**Sin Transacciones Recurrentes:**
- Problema: No se puede configurar transacciones mensuales automáticas, hay que ingresar cada vez manualmente.
- Bloquea: Los usuarios no pueden automatizar sueldo, arriendo, suscripciones.

**Sin Soporte Multi-Moneda:**
- Problema: Todos los cálculos asumen ARS. No se puede cambiar de moneda ni convertir entre ellas.
- Bloquea: Los usuarios con cuentas en múltiples monedas no pueden hacer seguimiento correcto de su patrimonio.

**Sin Validación de Datos en Supabase:**
- Problema: Dependiendo solo de validación del lado del cliente. Cualquiera con la clave API puede insertar datos inválidos.
- Bloquea: No se puede garantizar la integridad de los datos.

## Brechas de Cobertura de Tests

**Lógica del Store Sin Testear:**
- Qué no se testea: Métodos de `useFinanceStore` - `fetchAll()`, `addTransaction()`, `deleteTransaction()`, `updateAccountBalance()`.
- Archivos: `src/store/useFinanceStore.js`
- Riesgo: El refactoring del store o correcciones de bugs podrían romper el flujo de datos sin detección.
- Prioridad: Alta

**Integración de Componentes Sin Testear:**
- Qué no se testea: Renderizado de componentes, envío de formularios, flujo de eliminación de transacciones de extremo a extremo.
- Archivos: `src/pages/Dashboard.jsx`, `src/pages/Transactions.jsx`, `src/pages/Accounts.jsx`
- Riesgo: Bugs UI, fallos de validación de formularios, problemas de navegación no detectados.
- Prioridad: Alta

**Manejo de Fechas Sin Testear:**
- Qué no se testea: Parseo de fechas, agrupación mensual, manejo de zona horaria en `getMonthName()` y datos del gráfico.
- Archivos: `src/pages/Dashboard.jsx`
- Riesgo: Bugs de visualización de fechas, problemas de zona horaria, errores por uno en el cálculo de meses.
- Prioridad: Media

**Formateo de Números Sin Testear:**
- Qué no se testea: Formateo de moneda con `formatCurrency()`, coerción de Number en cálculos.
- Archivos: Múltiples archivos
- Riesgo: Bugs de visualización, cálculos incorrectos, propagación de NaN.
- Prioridad: Media

**Filtro y Búsqueda Sin Testear:**
- Qué no se testea: Funcionalidad de búsqueda, toggle de filtro, filtrado por tipo de categoría.
- Archivos: `src/pages/Transactions.jsx`
- Riesgo: Filtros que no funcionan, mostrando datos incorrectos, casos borde con estado vacío.
- Prioridad: Media

**Diseño Responsivo Sin Testear:**
- Qué no se testea: Layout móvil, layout de escritorio, cambio de navegación, interacciones táctiles.
- Archivos: `src/components/Layout.jsx`, todas las páginas
- Riesgo: Layout roto en diferentes tamaños de pantalla, móvil inutilizable.
- Prioridad: Media

---

*Auditoría de preocupaciones: 2026-04-05*
