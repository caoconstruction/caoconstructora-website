# CAO Constructora: official website

Corporate website for **Constructora Alfa y Omega (CAO)**, a full-service construction company based in Quito, Ecuador.
I designed, built and deployed this site for the client, and I maintain it.

**Live site:** [caoconstructora.com](https://caoconstructora.com)

## Tech stack

- [Astro 5](https://astro.build): main framework (static site generation)
- [Tailwind CSS 3](https://tailwindcss.com): utility-first styling
- [TypeScript](https://www.typescriptlang.org): static typing
- [MDX](https://mdxjs.com): blog and course content
- [Sharp](https://sharp.pixelplumbing.com): image optimization at build time

## Prerequisites

- Node.js 18 or later
- npm 9 or later

## Installation

```bash
npm install
```

## Commands

| Command           | Description                              |
|-------------------|------------------------------------------|
| `npm run dev`     | Local dev server at `localhost:4321`     |
| `npm run build`   | Builds the site into `./dist/`           |
| `npm run preview` | Previews the production build            |

## Project structure

```
src/
├── assets/          # Images and SVGs (processed by Astro)
├── components/      # Reusable Astro components
│   └── ui/          # Base UI components (Button, Section, etc.)
├── content/
│   ├── blog/        # Blog posts (.md / .mdx)
│   └── courses/     # Courses (.md / .mdx)
├── data/            # Structured data (projects, services)
├── layouts/         # Page templates
├── pages/           # Public site routes
├── scripts/         # TypeScript utilities (animations, galleries)
└── styles/          # Global CSS
public/
└── fonts/           # Web fonts (Atkinson Hyperlegible)
```

## Pages

| Route        | Description                        |
|--------------|------------------------------------|
| `/`          | Home page                          |
| `/services`  | Services offered                   |
| `/projects`  | Completed projects                 |
| `/about`     | About the company                  |
| `/blog`      | Blog                               |
| `/courses`   | Courses and training               |

## Editable content

- **Services**: `src/data/services.ts`
- **Projects**: `src/data/projects.ts`
- **Site constants** (name, phone, email, social links): `src/consts.ts`
- **Blog**: add `.md` or `.mdx` files to `src/content/blog/`
- **Courses**: add `.md` files to `src/content/courses/`

## Deployment

The site builds to static files in `./dist/` that work with any static host. It is configured for the domain `https://caoconstructora.com`.

```bash
npm run build
# Upload the contents of ./dist/ to the server
```

## Contact

- Website: [caoconstructora.com](https://caoconstructora.com)
- Email: info@caoconstructora.com
- WhatsApp: +593 99 055 6843
- Instagram: [@caoconstructora_](https://www.instagram.com/caoconstructora_/)

## Credits

Published with the client's permission. The logo, photos and company content belong to Constructora Alfa y Omega.
