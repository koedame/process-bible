# Website

A static site generated from [`bundle/en/`](../bundle/en/index.md) with [Astro](https://astro.build/), served as Cloudflare static assets, and a Cloudflare Worker that answers agents over MCP at `/mcp`. Every page also has a Markdown version, `llms.txt` lists them, and search runs in the browser. No page loads anything from another host.

## Run it

Node.js 22.12 or later. The site reads the bundle with the code in `tools/`, so install both.

```bash
(cd ../tools && npm ci)
npm ci
npm run dev
```

## Check it

```bash
npm run build
npm test
npm run test:mcp
npx playwright install chromium
npm run test:pages
```

`npm test` reads the built files: every link and anchor resolves, and nothing is loaded from another host. `npm run test:pages` serves the build with `wrangler dev` and, in Chromium, runs axe on every page in the sitemap, checks the response headers, requests and console, and walks through search, the chooser, the filters and the keyboard. It also draws every figure in DejaVu Sans, a wide font that many Linux readers get for `system-ui`, and fails on a label that leaves the frame, covers another label or has a line through it.

Two of these checks measure the labels in the figures, and label widths depend on the installed fonts: figures are drawn in `system-ui`, and on a machine where that is DejaVu Sans both fail. CI runs `test:pages` in the Playwright image named in [`ci.yml`](../.github/workflows/ci.yml). To run it in that image on Linux, after the two `npm ci` and `npm run build`, from `site/`:

```bash
image=$(grep -o 'mcr.microsoft.com/playwright:[^ ]*' ../.github/workflows/ci.yml)
docker run --rm --init --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$(dirname "$PWD"):$(dirname "$PWD")" -w "$PWD" "$image" npm run test:pages
```

`npm run test:mcp` serves the build with `wrangler dev`, calls every tool and reads the skill with the official MCP client. The endpoint reads only files of the build, stores nothing, and limits requests for each address and the size of requests and answers. The `local` environment in `wrangler.jsonc` has limits for development and tests; without limits the endpoint answers 500. A failed run ends with what `wrangler dev` wrote and when each request started and ended; a passing run does not print them.

`npm run screenshots` writes the main pages in light and dark, at 390 and 1280 pixels wide, to `test-results/screenshots/`. `npm run images` redraws the share image and the icons in `public/`.

## Where things are

| Path | What is in it |
|---|---|
| `src/lib/` | Reading the bundle and turning its Markdown into HTML and into the Markdown versions. `recommend.js` picks processes for a situation and needs neither Node nor a document, so the chooser page and a server can share it. `figure.js` reads each figure into the page as `<svg>`, without its `<style>`, which the content security policy would drop: `astro.config.mjs` adds the same rules, from `tools/lib/draw.js`, to the site's stylesheet |
| `src/lib/map/` | The figures of `/map/`, drawn from the frontmatter when the site is built. The two comparisons keep their lengths and rules in `feedback.js` and `branching.js`, each with the sentence of the page it rests on: the build fails when the page no longer says it, and a page that newly states a length needs an entry |
| `src/pages/` | One file per route |
| `worker/` | The MCP endpoint: the tools, and the skill through the [skills extension](https://modelcontextprotocol.io/extensions/skills/overview) as `skill://process-bible/`. Its `recommend` tool calls `src/lib/recommend.js`, and the build writes what else it reads to `dist/mcp-data/`, including the files of the skill, made by the same code as the zip |
| `public/` | Files served as they are, including the response headers in `_headers` |

`@playwright/test` and the image in the CI workflow move together: change both in one commit.

A page whose link points at a process that is not written yet prints the name without a link, so the catalog can be built while pages are still being added.
