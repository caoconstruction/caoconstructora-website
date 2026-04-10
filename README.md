# CAO Constructora — Sitio Web Oficial

Sitio web corporativo de **Constructora Alfa y Omega (CAO)**, empresa de construcción integral con sede en Quito, Ecuador.

## Stack tecnológico

- [Astro 5](https://astro.build) — framework principal (generación estática)
- [Tailwind CSS 3](https://tailwindcss.com) — estilos utilitarios
- [TypeScript](https://www.typescriptlang.org) — tipado estático
- [MDX](https://mdxjs.com) — contenido de blog y cursos
- [Sharp](https://sharp.pixelplumbing.com) — optimización de imágenes en build

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior

## Instalación

```bash
npm install
```

## Comandos

| Comando           | Descripción                              |
|-------------------|------------------------------------------|
| `npm run dev`     | Servidor local en `localhost:4321`       |
| `npm run build`   | Compila el sitio en `./dist/`            |
| `npm run preview` | Vista previa del build de producción     |

## Estructura del proyecto

```
src/
├── assets/          # Imágenes y SVGs (procesados por Astro)
├── components/      # Componentes Astro reutilizables
│   └── ui/          # Componentes UI base (Button, Section, etc.)
├── content/
│   ├── blog/        # Posts del blog (.md / .mdx)
│   └── courses/     # Cursos (.md / .mdx)
├── data/            # Datos estructurados (proyectos, servicios)
├── layouts/         # Plantillas de página
├── pages/           # Rutas públicas del sitio
├── scripts/         # Utilidades TypeScript (animaciones, galerías)
└── styles/          # CSS global
public/
└── fonts/           # Fuentes web (Atkinson Hyperlegible)
```

## Páginas

| Ruta         | Descripción                        |
|--------------|------------------------------------|
| `/`          | Página principal                   |
| `/services`  | Servicios ofrecidos                |
| `/projects`  | Proyectos realizados               |
| `/about`     | Sobre la empresa                   |
| `/blog`      | Blog                               |
| `/courses`   | Cursos y capacitaciones            |

## Contenido editable

- **Servicios** — `src/data/services.ts`
- **Proyectos** — `src/data/projects.ts`
- **Constantes del sitio** (nombre, teléfono, email, redes) — `src/consts.ts`
- **Blog** — agregar archivos `.md` o `.mdx` en `src/content/blog/`
- **Cursos** — agregar archivos `.md` en `src/content/courses/`

## Despliegue

El sitio genera archivos estáticos en `./dist/` compatibles con cualquier hosting estático. Configurado para el dominio `https://caoconstructora.com`.

```bash
npm run build
# Subir el contenido de ./dist/ al servidor
```

## Contacto

- Web: [caoconstructora.com](https://caoconstructora.com)
- Email: info@caoconstructora.com
- WhatsApp: +593 99 055 6843
- Instagram: [@caoconstructora_](https://www.instagram.com/caoconstructora_/)
