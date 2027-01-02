# Bruno Silva's portfolio

The site at [brunosilvinosilva.co.uk](https://brunosilvinosilva.co.uk): projects, work, writing and a CV.

Built with [Astro](https://astro.build), with [Vue](https://vuejs.org) for the parts people can use. Every page is static HTML, and a page only loads JavaScript if it has something interactive on it.

## Run it

Needs Node 22.

```sh
npm install
npm run dev      # local site with live reload
npm run build    # type check, then build to dist/
npm run preview  # serve the built site
npm run format
```

## Where things are

| Path                    | What it holds                                                   |
| ----------------------- | --------------------------------------------------------------- |
| `src/data/projects.ts`  | Name, colours, summary and order of every project               |
| `src/data/site.ts`      | Contact details, career dates and articles                      |
| `src/pages/`            | One file for each page, with its own words and layout           |
| `src/layouts/`          | The shared page shell, and the top and bottom of a project page |
| `src/components/demos/` | Interactive Vue pieces                                          |
| `src/styles/global.css` | Type, spacing and page transitions                              |
| `netlify.toml`          | Build settings, headers and redirects from the old addresses    |

## Add a project

1. Add it to `src/data/projects.ts`.
2. Put its images in `src/assets/`.
3. Add a page in `src/pages/projects/` that uses `Project.astro`.

## The commits chart

`netlify/functions/commits.mts` asks GitHub for weekly commit counts and keeps the answer for six hours. It needs two environment variables in Netlify:

- `GITHUB_TOKEN`: a fine-grained GitHub token. Choose “Only select repositories”, pick every repository in `GITHUB_REPOS`, and add one permission, Metadata (read-only). It can count commits but not read code. It expires, so replace it when it does. Never give it a `VITE_` or `PUBLIC_` name, which would put it in the page.
- `GITHUB_REPOS`: the repositories behind each project, such as `{"pubmates": ["repo-one", "repo-two"]}`.

Without them the chart shows `src/data/commits.json`.

## Update the CV

Edit `src/pages/cv.astro`, run `npm run build`, then `npm run assets`. That remakes the PDF and the image shown when the site is shared. It needs Playwright, which isn't a dependency: `npm install --no-save playwright`.

Netlify publishes `main`.
