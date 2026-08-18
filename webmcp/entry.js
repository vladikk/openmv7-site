import { registerTools } from '@nekuda/webmcp-sdk';
import { askSite } from './ask_site.js';
import { getInstallOptions } from './get_install_options.js';

// One registration scope: this site is a single page. The SDK no-ops in browsers
// with no WebMCP surface.
const registration = registerTools([askSite, getInstallOptions]);

addEventListener('pagehide', () => registration.unregister(), { once: true });
