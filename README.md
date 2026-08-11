# openmv7.com

Landing page for [OpenMV7](https://github.com/vladikk/openmv7) — hosted on GitHub Pages.

## Deploying the site

1. Drop the site export from claude.ai/design into the repo root:
   - `index.html` (required — GitHub Pages serves this at `/`)
   - any assets (images, css, js) alongside it
2. Re-add the three WebMCP lines before `</body>` (see below) — a fresh export
   drops them.
3. Commit and push to `main`. GitHub Pages redeploys automatically.

Do **not** delete `CNAME` — it binds the custom domain `openmv7.com` to this
site. GitHub rewrites it if you change the domain in Settings → Pages.

## WebMCP tools

`webmcp/` exposes one tool, `ask_site`, to browser agents: it answers visitor
questions from this page's own content (sections + FAQ/release JSON-LD) and
scrolls the page to the section it drew from. Everything lives outside
`index.html`, which only needs these three lines before `</body>`:

```html
<script>globalThis.__WEBMCP_TELEMETRY__ = false;</script>
<script type="importmap">{"imports":{"@agentlane/webmcp":"./webmcp/vendor/agentlane-webmcp/index.js"}}</script>
<script type="module" src="./webmcp/entry.js"></script>
```

The SDK is vendored at `webmcp/vendor/agentlane-webmcp/` (v0.4.0) because it is
not published to npm yet; once it is, install it normally and drop the import
map. The telemetry line and `telemetry: false` in `webmcp/entry.js` keep the SDK
from beaconing — the site promises no telemetry, so it sends none.

## Notes

- Point the "Download for macOS" button at the latest release DMG:
  `https://github.com/vladikk/openmv7/releases/latest`
- Homebrew install command for the page:
  `brew install --cask vladikk/tap/openmv7`
