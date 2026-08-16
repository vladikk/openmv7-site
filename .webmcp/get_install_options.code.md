# get_install_options — `webmcp/get_install_options.js`

Returns the three install paths from `webmcp/content.js` and scrolls the page to `#install` (rung-3 client action). Throws if the anchor is gone, so a page edit that drops the section surfaces instead of silently succeeding.

Verified in Chrome against the live `document.modelContext`: registers on load, returns all three methods (and filters to one), and scrolls the page from 0 to the Install section. The scroll is `behavior: instant` — the page sets `html{scroll-behavior:smooth}`, and a smooth scroll is dropped entirely when the animation cannot run, which would make the promised UI effect silently not happen.

```js
import { defineTool } from '@nekuda/webmcp-sdk';
import { INSTALL_METHODS, SITE } from './content.js';

const INSTALL_ANCHOR = 'install';

export const getInstallOptions = defineTool({
  stableKey: 'install.options',
  name: 'get_install_options',
  title: 'Get install options',
  description:
    'Return every way to install OpenMV7 on macOS — the Homebrew cask command, the direct .dmg download URL for the current release, and the build-from-source git command — together with the system requirements (macOS 14 Sonoma or later, Apple Silicon) and the license. Use this when someone asks how to get, download, or install the app, or which install method to pick. Scrolls the page to the Install section so the user sees the same three options on screen. Returns the install methods with their exact commands and links; it does not download or install anything.',
  inputSchema: {
    type: 'object',
    properties: {
      method: {
        type: 'string',
        enum: ['homebrew', 'dmg', 'source'],
        description: 'Optional filter — homebrew, dmg, or source. Omit to get all three.',
      },
    },
    required: [],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
  async execute({ method }) {
    if (!Array.isArray(INSTALL_METHODS) || INSTALL_METHODS.length === 0) {
      throw new Error('get_install_options: the install content bundle is empty');
    }

    const methods = method
      ? INSTALL_METHODS.filter((m) => m.id === method)
      : INSTALL_METHODS.slice();

    if (method && methods.length === 0) {
      throw new Error(
        `get_install_options: unknown install method "${method}" — expected one of ${INSTALL_METHODS.map((m) => m.id).join(', ')}`,
      );
    }

    const section = document.getElementById(INSTALL_ANCHOR);
    if (!section) {
      throw new Error(`get_install_options: the #${INSTALL_ANCHOR} section is missing from the page`);
    }
    // Instant, not smooth: the page sets html{scroll-behavior:smooth}, and a smooth
    // scroll is dropped outright when the animation cannot run (a backgrounded tab,
    // for one). The tool promises the section is on screen, so the jump must land.
    section.scrollIntoView({ behavior: 'instant', block: 'start' });

    return {
      version: SITE.version,
      requirements: SITE.requirements,
      license: SITE.license,
      repository: SITE.repository,
      methods,
      scrolledTo: `${SITE.url}#${INSTALL_ANCHOR}`,
    };
  },
});
```
