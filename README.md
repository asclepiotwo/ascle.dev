# ascle.dev

Portfolio técnico personal estático construido con **Astro 5**, CSS con variables (`dark`/`light`), fuentes autoalojadas (`@fontsource-variable/inter` y `@fontsource-variable/jetbrains-mono`) y consola interactiva ligera (`>_`).

Todo el texto visible vive en archivos Markdown dentro de `src/content/` validados con Zod, de modo que puedes editar cualquier contenido directamente desde la interfaz web de GitHub sin tocar componentes `.astro`.

---

## Editar contenido desde GitHub

| Qué quieres cambiar | Archivo |
| :--- | :--- |
| Título SEO, navegación, etiquetas de botones, footer y textos de la consola `>_` | `src/content/site/settings.md` |
| Título principal, subtítulo y botones del Hero | `src/content/sections/hero.md` |
| Stack técnico, enlaces sociales y visibilidad del correo | `src/content/sections/contact.md` |
| Proyectos mostrados en la página principal | `src/content/projects/*.md` |

### Activar u ocultar `javier@ascle.dev`

Edita `src/content/sections/contact.md` y cambia `showEmail`:

```yaml
showEmail: true   # false para ocultarlo por completo del HTML generado
email: "javier@ascle.dev"
```

Mientras `showEmail` sea `false`, el correo no se renderiza ni en la sección de contacto ni en el comando `links` de la consola.

### Añadir un proyecto nuevo

Crea un nuevo archivo `.md` dentro de `src/content/projects/` (por ejemplo `src/content/projects/mi-proyecto.md`) con este formato:

```yaml
---
title: "Nombre del proyecto"
tagline: "Resumen breve en una línea."
summary: "Descripción técnica de 2-3 líneas."
status: "activo"          # activo | en-desarrollo | archivado
spotlight: false          # true para mostrarlo destacado a ancho completo arriba
featured: true            # false para ocultarlo de la v1
order: 5                  # orden ascendente en la cuadrícula
stack:
  - Python
  - Linux
repoUrl: "https://github.com/asclepiotwo/repo"   # opcional
liveUrl: "https://ejemplo.ascle.dev"             # opcional
---
Contenido detallado reservado para futuras subpáginas `/proyectos/[slug]`.
```

---

## Desarrollo local

```bash
npm install
npm run dev       # servidor de desarrollo
npm run check     # comprobación de tipos y Astro
npm run build     # compilación estática en dist/
npm run preview   # vista previa del build final
```

## Despliegue en Cloudflare Pages

- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist`

La salida es 100 % estática en `dist/` sin funciones de servidor.
