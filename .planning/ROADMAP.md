# TodaLaPlata v1 Hoja de Ruta

**Estado:** Aprobado
**Última Actualización:** 2026-04-06
**Granularidad:** Fina (9 fases)
**Cobertura:** 57/57 requisitos v1 mapeados

---

## Fases

- [ ] **Fase 1: Configuración de Supabase Auth** - Base de autenticación multi-usuario con verificación de email y recuperación de contraseña
- [ ] **Fase 2: Rutas Protegidas y Aislamiento de Usuario** - Enrutamiento seguro, políticas RLS y aislamiento de datos por usuario
- [ ] **Fase 3: CRUD de Gestión de Cuentas** - Crear, leer, editar y eliminar cuentas bancarias con seguimiento de saldo
- [ ] **Fase 4: CRUD de Gestión de Categorías** - Categorías personalizadas de ingreso/gasto con soporte de seed data
- [ ] **Fase 5: CRUD de Transacciones y Edición** - Crear, leer, editar y eliminar transacciones con asignación automática de moneda
- [ ] **Fase 6: Validación de Formularios y Manejo de Errores** - Validación inline, mensajes de error y retroalimentación al usuario en toda la app
- [ ] **Fase 7: Búsqueda, Filtro y Ordenamiento de Transacciones** - Descubrimiento avanzado y ordenamiento de transacciones
- [ ] **Fase 8: Mejoras al Dashboard** - Métricas del dashboard, gráficos mensuales y reportes de saldo
- [ ] **Fase 9: Visualización Multi-Moneda y Rendimiento** - Formateo de moneda, mejoras de UX y optimización

---

## Detalle de Fases

### Fase 1: Configuración de Supabase Auth
**Objetivo**: Los usuarios pueden registrarse, iniciar sesión y recuperar contraseña de forma segura por email

**Depende de**: Ninguna (base)

**Requisitos**: AUTH-01, AUTH-02, AUTH-03, AUTH-04

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. El usuario puede registrarse con email y contraseña (valida formato y fortaleza)
2. El usuario recibe email de confirmación tras el registro
3. El usuario puede resetear contraseña olvidada mediante link de email
4. El usuario puede iniciar sesión con email/contraseña después del registro

**Planes**: 2 planes en 2 olas
- [ ] 01-01-PLAN.md — Extend AuthProvider con métodos email/password, instalar librerías de validación (react-hook-form, zod, sonner), crear esquemas Zod
- [ ] 01-02-PLAN.md — Crear formularios signup/login/password reset, actualizar Landing page con tabs, agregar rutas /auth/confirm y /auth/reset-password

---

### Fase 2: Rutas Protegidas y Aislamiento de Usuario
**Objetivo**: Las sesiones de usuario persisten de forma segura, las rutas protegen el contenido autenticado, y los usuarios ven solo sus propios datos

**Depende de**: Fase 1

**Requisitos**: AUTH-05, AUTH-06, AUTH-07, AUTH-08, ACCT-05

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. El usuario permanece autenticado después de refrescar el navegador
2. El usuario puede cerrar sesión desde cualquier página y es redirigido al login
3. Un usuario no autenticado no puede acceder a las páginas de la app (todas las rutas protegidas)
4. El usuario A no puede ver las cuentas, transacciones o categorías del usuario B (RLS aplicado)
5. Las políticas RLS de Supabase están activas para todas las tablas (cuentas, categorías, transacciones)

**Planes**: Por definir
**Indicación UI**: sí

---

### Fase 3: CRUD de Gestión de Cuentas
**Objetivo**: Los usuarios pueden crear, ver, editar y eliminar sus cuentas bancarias con seguimiento de moneda y saldo

**Depende de**: Fase 2

**Requisitos**: ACCT-01, ACCT-02, ACCT-03, ACCT-04, ACCT-06

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. El usuario puede crear una cuenta con nombre, tipo, moneda (CLP/USD) y saldo inicial
2. El usuario puede ver la lista de todas sus cuentas con saldo actual y tipo
3. El usuario puede editar nombre y tipo de una cuenta
4. El usuario puede eliminar una cuenta vacía (sin error si no tiene transacciones)
5. El usuario no puede eliminar una cuenta con transacciones (el error explica por qué)

**Planes**: Por definir
**Indicación UI**: sí

---

### Fase 4: CRUD de Gestión de Categorías
**Objetivo**: Los usuarios pueden crear, ver, editar y eliminar categorías personalizadas de ingreso/gasto con validación adecuada

**Depende de**: Fase 2

**Requisitos**: CAT-01, CAT-02, CAT-03, CAT-04, CAT-05, CAT-06

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. El usuario puede crear una categoría personalizada con nombre, tipo (ingreso/gasto), icono/color opcionales
2. El usuario puede ver las categorías agrupadas por tipo (ingresos vs gastos)
3. El usuario puede editar el nombre y tipo de una categoría
4. El usuario puede eliminar una categoría vacía (sin error si no tiene transacciones)
5. Las categorías del seed data están disponibles para todos los usuarios
6. El usuario no puede eliminar una categoría con transacciones (el error explica por qué)

**Planes**: Por definir
**Indicación UI**: sí

---

### Fase 5: CRUD de Transacciones y Edición
**Objetivo**: Los usuarios pueden crear, ver, editar y eliminar transacciones con herencia automática de moneda desde la cuenta

**Depende de**: Fase 3, Fase 4

**Requisitos**: TXN-01, TXN-02, TXN-03, TXN-04, TXN-08

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. El usuario puede crear una transacción con monto, fecha, categoría, cuenta, descripción
2. La transacción hereda automáticamente la moneda de la cuenta seleccionada (CLP o USD)
3. El usuario puede editar una transacción existente (monto, fecha, categoría, descripción, cuenta)
4. El usuario puede eliminar una transacción con diálogo de confirmación
5. Las últimas 6 transacciones se muestran en el dashboard sin refresco manual

**Planes**: Por definir
**Indicación UI**: sí

---

### Fase 6: Validación de Formularios y Manejo de Errores
**Objetivo**: Mensajes de validación amigables, notificaciones de error y retroalimentación de operaciones en toda la app

**Depende de**: Fase 5

**Requisitos**: VAL-01, VAL-02, VAL-03, VAL-04, VAL-05, VAL-06, ERR-01, ERR-02, ERR-03, ERR-04

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. Los campos requeridos vacíos muestran error de validación inline (email, contraseña, monto, fecha)
2. El formato de email inválido muestra error de validación en registro/login
3. La contraseña con menos de 8 caracteres muestra error de validación
4. Un monto de transacción ≤ 0 muestra error de validación
5. Una descripción de más de 255 caracteres muestra error de validación
6. Los errores de operación (fallo al guardar, eliminar, etc.) se muestran en toast/modal con detalles
7. Los errores al eliminar explican el motivo (ej: "No se puede eliminar una cuenta con 5 transacciones")
8. Los fallos de login muestran error específico (email no encontrado vs contraseña incorrecta)

**Planes**: Por definir
**Indicación UI**: sí

---

### Fase 7: Búsqueda, Filtro y Ordenamiento de Transacciones
**Objetivo**: Los usuarios pueden descubrir transacciones mediante búsqueda, filtrado y ordenamiento para una navegación fácil

**Depende de**: Fase 5

**Requisitos**: TXN-05, TXN-06, TXN-07

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. El usuario puede filtrar transacciones por cuenta
2. El usuario puede filtrar transacciones por categoría
3. El usuario puede filtrar por tipo de transacción (ingreso/gasto)
4. El usuario puede buscar transacciones por texto de descripción
5. Las transacciones se muestran ordenadas por fecha (más recientes primero)
6. Los filtros y la búsqueda se pueden combinar

**Planes**: Por definir
**Indicación UI**: sí

---

### Fase 8: Mejoras al Dashboard
**Objetivo**: El dashboard muestra una visión financiera completa con saldos, métricas mensuales y gráficos

**Depende de**: Fase 5

**Requisitos**: DASH-01, DASH-02, DASH-03, DASH-04

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. El dashboard muestra el saldo total en CLP y USD por separado
2. El dashboard muestra los totales de ingresos y gastos del mes actual
3. El dashboard muestra un gráfico de 6 meses de tendencias de ingresos/gastos
4. El dashboard muestra las últimas 6 transacciones en orden
5. Todos los montos están correctamente formateados según su moneda

**Planes**: Por definir
**Indicación UI**: sí

---

### Fase 9: Visualización Multi-Moneda y Rendimiento
**Objetivo**: Formateo consistente de moneda, UX optimizada y mejoras de rendimiento en toda la app

**Depende de**: Fase 8

**Requisitos**: CURR-01, CURR-02, CURR-03, CURR-04, DASH-05, PERF-01, PERF-02, PERF-03, PERF-04

**Criterios de Éxito** (lo que debe ser VERDADERO):
1. Todos los montos en CLP formateados con separadores adecuados (formato 1.000 o 1,000)
2. Todos los montos en USD muestran el símbolo $ y decimales .00
3. Cada transacción se muestra en la moneda de su cuenta (sin conversiones)
4. Los totales del dashboard muestran tanto CLP como USD correctamente formateados
5. Los arrays de dependencias de useEffect corregidos (fetchAll solo en mount, sin loops infinitos)
6. Editar una transacción no provoca refetch innecesario de datos
7. Los botones de envío del formulario se deshabilitan mientras se guarda (mostrando estado de carga)
8. Los estados de carga son visibles mientras se obtienen datos

**Planes**: Por definir
**Indicación UI**: sí

---

## Seguimiento de Progreso

| Fase | Objetivo | Requisitos | Criterios | Estado |
|------|----------|------------|-----------|--------|
| 1 | Supabase Auth | 4 | 4 | Sin iniciar |
| 2 | Rutas Protegidas | 5 | 5 | Sin iniciar |
| 3 | CRUD Cuentas | 5 | 5 | Sin iniciar |
| 4 | CRUD Categorías | 6 | 6 | Sin iniciar |
| 5 | CRUD Transacciones | 5 | 5 | Sin iniciar |
| 6 | Validación de Formularios | 10 | 8 | Sin iniciar |
| 7 | Búsqueda/Filtro/Orden | 3 | 6 | Sin iniciar |
| 8 | Dashboard | 4 | 5 | Sin iniciar |
| 9 | Moneda y Rendimiento | 9 | 8 | Sin iniciar |

**Cobertura total v1: 57/57 requisitos**

---

## Grafo de Dependencias

```
Fase 1: Configuración Auth
    ↓
Fase 2: Rutas Protegidas y RLS
    ↓
Fase 3: CRUD Cuentas ← Fase 4: CRUD Categorías (paralelas)
    ↓                      ↓
    └─────────Fase 5: CRUD Transacciones
                ↓
        Fase 6: Validación y Errores (paralela con 7)
                ↓
        Fase 7: Búsqueda/Filtro/Orden (paralela con 6)
                ↓
        Fase 8: Dashboard
                ↓
        Fase 9: Moneda y Rendimiento
```

---

## Notas

- Las fases 3 y 4 pueden ejecutarse en paralelo después de la Fase 2
- Las fases 6 y 7 pueden ejecutarse en paralelo con la Fase 5
- Las fases están dimensionadas para ~1 semana de desarrollo enfocado cada una (desarrollador solo)
- Todas las fases asumen una app incrementalmente usable (slices verticales, no capas horizontales)
- El rendimiento y el formateo de moneda se difieren a la fase final para mayor estabilidad