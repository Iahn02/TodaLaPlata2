# Integraciones Externas

**Fecha de Análisis:** 2026-04-05

## APIs y Servicios Externos

**Base de Datos y Backend:**
- Supabase - Plataforma completa de backend como servicio que provee base de datos PostgreSQL, suscripciones en tiempo real y autenticación
  - SDK/Cliente: `@supabase/supabase-js` 2.101.1
  - Inicialización del cliente: `src/lib/supabase/client.js`
  - Auth: variables de entorno `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

## Almacenamiento de Datos

**Bases de Datos:**
- Supabase (PostgreSQL)
  - Conexión: Vía `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`
  - Cliente: SDK `@supabase/supabase-js`
  - Tablas: `transactions`, `categories`, `accounts` (inferido desde `src/store/useFinanceStore.js`)

**Almacenamiento de Archivos:**
- No aplica - sin integraciones de almacenamiento de archivos detectadas

**Caché:**
- Ninguno - la aplicación depende de la gestión de estado Zustand para caché del lado del cliente

## Autenticación e Identidad

**Proveedor de Auth:**
- Supabase Authentication (integrado)
  - Implementación: Usa la clave anónima de Supabase para acceso público
  - Control de Acceso Basado en Roles: No detectado (usando acceso anónimo público)

**Implementación Actual:**
- Sin flujos de autenticación explícitos detectados en el codebase
- Usa la clave pública anónima de Supabase para todo el acceso a datos
- Nota: La aplicación parece estar usando acceso anónimo público; se debe configurar row-level security (RLS) en Supabase si se requiere seguridad

## Monitoreo y Observabilidad

**Seguimiento de Errores:**
- Ninguno detectado

**Logs:**
- Solo consola del navegador (sin logging centralizado detectado)

## CI/CD y Despliegue

**Hosting:**
- Aún no desplegado (etapa de desarrollo)
- Compatible con: Vercel, Netlify, GitHub Pages, AWS S3 + CloudFront, o cualquier hosting estático

**Pipeline CI:**
- Ninguno detectado

**Artefactos de Build:**
- Directorio de salida: `dist/`
- Generado por: `npm run build`

## Configuración de Entorno

**Variables de entorno requeridas:**
- `VITE_SUPABASE_URL` - URL del proyecto Supabase (formato: `https://[project-id].supabase.co`)
- `VITE_SUPABASE_ANON_KEY` - Clave anónima pública de Supabase para acceso del lado del cliente

**Ubicación de secretos:**
- Local: `.env.local` (no commiteado, en `.gitignore`)
- Plantilla de ejemplo: `.env.example` (seguro para commitear)

## Webhooks y Callbacks

**Entrantes:**
- Ninguno detectado

**Salientes:**
- Ninguno detectado

## Flujo de Datos a Servicios Externos

**Patrón de Consulta Supabase:**
- Consultas directas del lado del cliente vía `supabase.from('[tabla]').select()...`
- Ubicación: `src/store/useFinanceStore.js` - El store Zustand maneja todas las operaciones de datos
- Operaciones:
  - `fetchAll()` - Obtiene transacciones (con categorías y cuentas relacionadas), categorías y cuentas
  - `addTransaction(data)` - Inserta nueva transacción y refresca datos
  - `deleteTransaction(id)` - Elimina transacción y refresca datos
  - `updateAccountBalance(accountId, amount, type)` - Actualiza el saldo de la cuenta tras una transacción

**Características en Tiempo Real:**
- No implementadas - La aplicación usa patrón manual de fetch/refresh

## Consideraciones de Seguridad

**Estado Actual:**
- Solo acceso con clave anónima pública (sin autenticación de usuario)
- Todas las consultas a la base de datos ocurren del lado del cliente
- Sin capa de API gateway ni validación del backend
- Row-Level Security (RLS) debe configurarse en Supabase para prevenir acceso no autorizado

**Recomendaciones:**
- Implementar autenticación adecuada (Supabase Auth o personalizada)
- Agregar políticas RLS a las tablas de Supabase
- Considerar capa de API backend para operaciones sensibles
- Validar la identidad del usuario antes de permitir modificaciones de datos

---

*Auditoría de integraciones: 2026-04-05*
