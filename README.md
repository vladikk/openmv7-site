# openmv7.com

Landing page for [OpenMV7](https://github.com/vladikk/openmv7) — hosted on GitHub Pages.

## Deploying the site

1. Drop the site export from claude.ai/design into the repo root:
   - `index.html` (required — GitHub Pages serves this at `/`)
   - any assets (images, css, js) alongside it
2. Commit and push to `main`. GitHub Pages redeploys automatically.

Do **not** delete `CNAME` — it binds the custom domain `openmv7.com` to this
site. GitHub rewrites it if you change the domain in Settings → Pages.

## Notes

- Point the "Download for macOS" button at the latest release DMG:
  `https://github.com/vladikk/openmv7/releases/latest`
- Homebrew install command for the page:
  `brew install --cask vladikk/tap/openmv7`
