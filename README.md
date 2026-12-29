# Vitor Aleluia’s personal blog

The source for [vitoraleluia.com](https://vitoraleluia.com), a personal site and technical blog built with Astro. The site includes articles on software engineering, a CV, and an RSS feed.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev -- --background` | Start the local dev server in the background |
| `npm run astro -- dev stop` | Stop the background dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
public/            Static files served as-is
src/
  assets/          Images processed by Astro
  components/      Reusable UI components
  content/blog/    Markdown blog posts
  layouts/         Shared page layouts
  pages/           Site routes
  styles/          Shared styles
```
