# Stack Tecnológico

**Fecha de Análisis:** 2026-04-05

## Lenguajes

**Principal:**
- JavaScript (JSX) - Componentes React y lógica de la aplicación
- CSS - Estilos con el framework utilitario Tailwind CSS

## Runtime

**Entorno:**
- Node.js (versión no especificada en `.nvmrc` ni en la configuración)

**Gestor de Paquetes:**
- npm (Node Package Manager)
- Lockfile: `package-lock.json` (presente)

## Frameworks

**Core:**
- React 18.3.1 - Librería UI y framework de componentes
- React Router DOM 6.30.3 - Enrutamiento del lado del cliente y navegación
- Vite 5.4.10 - Herramienta de build y servidor de desarrollo

**UI y Estilos:**
- Tailwind CSS 3.4.19 - Framework CSS utilitario
- PostCSS 8.5.8 - Transformación CSS con plugin autoprefixer
- Autoprefixer 10.4.27 - Automatización de prefijos de vendor
- Class Variance Authority 0.7.1 - Gestión de variantes de componentes
- Tailwind Merge 3.5.0 - Combinación de clases Tailwind CSS
- clsx 2.1.1 - Utilidades para clases CSS condicionales

**Íconos:**
- Lucide React 1.7.0 - Librería de íconos SVG

**Visualización de Datos:**
- Recharts 2.15.4 - Librería de gráficos React para análisis financiero

**Testing:**
- No detectado

**Build/Dev:**
- @vitejs/plugin-react 4.3.3 - Soporte React Fast Refresh para Vite
- Vite Plugin PWA 0.20.5 - Soporte para Progressive Web App
- ESLint 9.13.0 - Linting de JavaScript
- @eslint/js 9.13.0 - Config ESLint JS
- eslint-plugin-react 7.37.2 - Reglas de linting para React
- eslint-plugin-react-hooks 5.0.0 - Linting de hooks de React
- eslint-plugin-react-refresh 0.4.14 - Linting de Fast Refresh
- globals 15.11.0 - Variables globales para diferentes entornos

## Dependencias Clave

**Críticas:**
- @supabase/supabase-js 2.101.1 - SDK de Supabase para acceso a base de datos y API. Persistencia central de datos.

**Infraestructura:**
- Zustand 4.5.7 - Librería de gestión de estado liviana para el estado de la aplicación

## Configuración

**Entorno:**
- Variables de entorno de Vite vía `import.meta.env`
- Variables requeridas configuradas en `.env` (no commiteado)
- Configuración de ejemplo en `.env.example`:
  - `VITE_SUPABASE_URL` - URL del proyecto Supabase
  - `VITE_SUPABASE_ANON_KEY` - Clave anónima pública de Supabase

**Build:**
- `vite.config.js` - Configuración del bundler Vite con plugin React, plugin PWA y alias de ruta (`@` → `./src`)
- `tailwind.config.js` - Personalización del tema Tailwind CSS con variables CSS para colores
- `postcss.config.js` - Configuración de plugins PostCSS (Tailwind + Autoprefixer)
- `eslint.config.js` - Configuración ESLint para archivos JS/JSX con reglas de React y hooks
- `jsconfig.json` - Configuración de alias de ruta de JavaScript

## Requisitos de Plataforma

**Desarrollo:**
- Node.js con npm
- Navegador moderno con soporte ES2020+
- Git para control de versiones

**Producción:**
- Hosting estático (SPA - Single Page Application)
- Plataformas compatibles: Vercel, Netlify, GitHub Pages, AWS S3 + CloudFront, o cualquier hosting web estático
- Soporte PWA para capacidad offline e instalabilidad
- HTTPS requerido para conectividad con Supabase

## Scripts del Paquete

```bash
npm run dev      # Iniciar servidor de desarrollo Vite (http://localhost:5173)
npm run build    # Compilar para producción en el directorio dist/
npm run lint     # Ejecutar ESLint en todos los archivos
npm run preview  # Previsualizar el build de producción localmente
```

---

*Análisis del stack: 2026-04-05*
