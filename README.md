# My portfolio

[blackpanther26.github.io](https://blackpanther26.github.io/) is my site for projects, research, and things I write.

## Run locally

Use Node 22.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Edit the site

- [Bio, links, and interests](content/site.js)
- [Projects](content/projects.js). Set `featured` to put one on the homepage.
- [Publications](content/publications.js)
- [Posts](posts/). Add a Markdown file with `title` and `date` in the front matter. The filename sets the URL.

`npm run build` exports the site to `out/`. Run `npm start` to preview that build. GitHub Actions publishes the site on pushes to `main`.
