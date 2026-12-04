# openmv7.com

Landing page for [OpenMV7](https://github.com/vladikk/openmv7) — hosted on GitHub Pages.

## Deploying the site

1. Drop the site export from claude.ai/design into the repo root:
   - `index.html` (required — GitHub Pages serves this at `/`)
   - any assets (images, css, js) alongside it
2. Re-add the two WebMCP tags to `<head>` — a fresh export does not have them
   (see [WebMCP tools](#webmcp-tools) below):
   ```html
   <script type="importmap">
   { "imports": { "@nekuda/webmcp-sdk": "./webmcp/vendor/nekuda-webmcp-sdk-0.4.0.js" } }
   </script>
   <script type="module" src="./webmcp/entry.js"></script>
   ```
3. Commit and push to `main`. GitHub Pages redeploys automatically.

Do **not** delete `CNAME` — it binds the custom domain `openmv7.com` to this
site. GitHub rewrites it if you change the domain in Settings → Pages.

## WebMCP tools

`webmcp/` exposes two read-only tools to browser agents, so an agent answers
from this page instead of scraping it:

- `ask_site` — keyword search over the site's own copy; returns the matching
  sections with their on-page anchors and scrolls to the best match.
- `get_install_options` — the Homebrew command, the .dmg URL and the source
  build, plus version and requirements; scrolls the page to Install.

Both answer from `webmcp/content.js`, a hand-maintained bundle mirroring the
page copy — **update it when you change the copy in `index.html`**, or the tools
will answer with stale text. The release version and .dmg URL live there too.

The SDK is vendored at a pinned version (no CDN at runtime) and registered in
`webmcp/entry.js`.

## Notes

- Point the "Download for macOS" button at the latest release DMG:
  `https://github.com/vladikk/openmv7/releases/latest`
- Homebrew install command for the page:
  `brew install --cask vladikk/tap/openmv7`
