# TodaLaPlata

## Qué Es

App de finanzas personales multi-usuario construida con React + Vite + Supabase. Permite a cada usuario registrar y gestionar sus cuentas bancarias, transacciones y categorías personalizadas en CLP y USD. Diseño neumórfico, responsivo y preparado para funcionar como PWA.

## Valor Central

Cada usuario puede ver y controlar en tiempo real en qué está gastando su plata, con datos que son suyos y nadie más puede ver.

## Requisitos

### Validados

- ✓ Dashboard con balance general, gráfico mensual y transacciones recientes — existente
- ✓ Listado y búsqueda/filtro de transacciones — existente
- ✓ Crear y eliminar transacciones — existente
- ✓ Listado de cuentas con estadísticas básicas — existente
- ✓ Diseño neumórfico responsivo (mobile bottom nav + desktop sidebar) — existente
- ✓ Configuración PWA básica — existente
- ✓ Login con Google OAuth (infraestructura Supabase Auth) — existente

### Activos

- [ ] Usuario puede registrarse e iniciar sesión con email/password (Google OAuth ya existe)
- [ ] Cada usuario ve únicamente sus propios datos (aislamiento por user_id)
- [ ] Usuario puede crear, editar y eliminar cuentas bancarias (nombre, tipo, moneda CLP/USD)
- [ ] Usuario puede crear, editar y eliminar categorías personalizadas (ingreso/gasto)
- [ ] Usuario puede editar transacciones existentes (actualmente solo add/delete)
- [ ] Errores de operación se muestran al usuario (actualmente silenciosos)
- [ ] Validación robusta de formularios (amounts, fechas, campos requeridos)
- [ ] useEffect con dependencias correctas (actualmente causa re-fetch infinito)

### Fuera de Alcance

- Transferencias entre cuentas — complejidad extra, diferir a v2
- Multi-moneda con tasas de cambio automáticas — API externa, diferir a v2
- Exportar CSV/PDF — v2
- Presupuestos y metas — v2
- Transacciones recurrentes — v2
- PWA offline completa — v2
- TypeScript — refactor mayor, diferir o hacerlo incremental

## Contexto

- Stack existente: React + Vite, Zustand, Supabase (JS SDK), Tailwind CSS, Recharts, vite-plugin-pwa
- Supabase Auth ya está configurado y funcional con Google OAuth (AuthProvider en src/hooks/useAuth.jsx)
- La Fase 1 solo necesita agregar email/password a la infraestructura existente de Supabase Auth
- La app usa diseño neumórfico custom definido en `src/index.css` — mantener consistencia visual
- Monedas: CLP (peso chileno) y USD — el formateo de moneda debe manejar ambas
- Los datos actuales en Supabase son seed data; al agregar auth, las tablas necesitan columna `user_id`
- Errores completamente silenciosos hoy: el store hace `if (!error)` pero nunca notifica al usuario
- useEffect sin dependency array en todas las páginas → loops de fetch

## Restricciones

- **Tech stack**: React + Supabase — no cambiar backend ni framework
- **Diseño**: Mantener el sistema neumórfico existente — no rediseñar desde cero
- **Base de datos**: Supabase con RLS (Row Level Security) para aislamiento por usuario
- **Monedas**: CLP y USD en v1, sin conversión automática

## Decisiones Clave

| Decisión | Justificación | Resultado |
|----------|---------------|-----------|
| Multi-usuario con Supabase Auth | Requisito del usuario; Supabase Auth es la solución natural dado el stack | — Pendiente |
| RLS en Supabase para aislamiento | Más seguro que filtrar por user_id solo en cliente | — Pendiente |
| Mantener Zustand como gestor de estado | Evitar reescritura; agregar persist middleware | — Pendiente |
| CLP + USD sin conversión automática | Simplicidad en v1; usuario ingresa montos en la moneda de la cuenta | — Pendiente |

---
*Última actualización: 2026-04-06 tras descubrimiento de auth (Google OAuth ya existe)*
