# Priyanshu Chahal’s portfolio

A static Next.js portfolio for software projects, research, and technical writing. It uses the Pages Router and publishes the exported files to GitHub Pages. Page content is built locally from the repository.

## Local development

Use the Node version in `.nvmrc` and npm.

```sh
nvm use
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production preview:

```sh
npm run lint
npm run build
npm start -- --listen tcp://127.0.0.1:4173
```

Open [localhost:4173](http://127.0.0.1:4173). The preview serves the files in `out/`, including the extensionless article and project routes.

## Edit content

| Content | File | How to update it |
| --- | --- | --- |
| Identity, education, links, experience, and current interests | [content/site.js](content/site.js) | Edit `site`. When a public-safe résumé is approved, put it in `public/` and set `site.resume` to its path. |
| Projects | [content/projects.js](content/projects.js) | Add a unique URL slug, summary, category, technologies, ownership, and case-study sections. Optional fields include status, contributions, results, links, illustration, and related publication. Array order controls display order. Set `featured` to show a project on the homepage. Set `preview` on a repository or demo link to show it in the archive card. |
| Publications | [content/publications.js](content/publications.js) | Add a unique slug, title, ordered authors, year, venue, status, summary, PDF, and official citation details. Optional fields include methods, results, DOI, resources, and related project slugs. The first featured paper appears on the homepage and at `/research`. Every paper has an address under `/research/`. |
| Writing | [posts/](posts/) and [content/writing.js](content/writing.js) | Add a Markdown file with `title` and `date` front matter. The filename becomes the URL slug. Add an optional `description` in front matter or the metadata record. Keep filenames stable once published. |
| Experiments | [content/site.js](content/site.js) | Add a `{ title, description, url }` record to `experiments` to enable `/lab` and its footer link. A local experiment URL should point to an actual page or static asset. |

For a project image, place the file under `public/` and use an `image` record with `src`, `alt`, `width`, and `height`. Otherwise use one of the diagram types in [components/visuals.js](components/visuals.js). Keep project scopes and personal contributions explicit, especially for shared repositories.

Writing supports Markdown tables, fenced code with a language tag, inline math with single dollar delimiters, and display math with double dollar delimiters. KaTeX compiles the notation during the build to native MathML for modern browsers. Heading links, navigation, reading time, syntax highlighting, and code copy controls are generated automatically. The existing GRU article is still at `/posts/gated-recurrent-units` and its images retain their original URLs.

## Customize the design

Light and dark design tokens live at the top of [styles/global.css](styles/global.css). The site follows the system theme until a visitor uses the theme toggle. The typography uses system fonts, and diagrams are served from the site. Update `public/favicon.svg` and `public/social-card.png` if the identity or design changes.

## Deploy to GitHub Pages

The included [Deploy to GitHub Pages workflow](.github/workflows/deploy.yml) installs the locked dependencies, runs lint, builds the static export, and uploads `out/`. Use **GitHub Actions** as the Pages source. Once publishing is approved, merge or push the reviewed changes to `main` in the existing repository and check the workflow’s deployment result.

This is a user-site repository hosted at the domain root. Keep the existing export routing if publishing there. The build creates `robots.txt`, `sitemap.xml`, and `.nojekyll`, using the canonical domain from `content/site.js`. The workflow publishes on successful pushes to `main`.
