```js
import { defineTool } from '@nekuda/webmcp-sdk';
import { INSTALL_OPTIONS, RELEASE } from './content.js';

export const getInstallOptions = defineTool({
  stableKey: 'install.options',
  name: 'get_install_options',
  title: 'Get install options',
  description:
    'Return every way to install OpenMV7 on macOS — the Homebrew cask command, the direct .dmg download URL for the current release, and the build-from-source clone command — along with the current version and the macOS and hardware requirements. Use it when the user asks how to install, download or update OpenMV7, or which release is current. Scrolls the page to the Install section so the user sees the same options. Read-only: it does not download, install or run anything.',
  inputSchema: {
    type: 'object',
    properties: {
      method: {
        type: 'string',
        enum: ['homebrew', 'dmg', 'source'],
        description: 'Narrow the answer to one install path. Omit to get all three.',
      },
    },
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
  async execute({ method }) {
    const options = method ? INSTALL_OPTIONS.filter((option) => option.method === method) : INSTALL_OPTIONS;

    if (options.length === 0) {
      throw new Error(
        `get_install_options: unknown install method "${method}" — expected homebrew, dmg or source.`,
      );
    }

    const installSection = document.getElementById('install');
    if (!installSection) {
      throw new Error(
        'get_install_options: the #install section is missing from the page — webmcp/content.js is out of sync with index.html.',
      );
    }
    installSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    return {
      version: RELEASE.version,
      requirements: RELEASE.requirements,
      license: RELEASE.license,
      price: RELEASE.price,
      options,
      scrolledTo: '#install',
    };
  },
});
```
