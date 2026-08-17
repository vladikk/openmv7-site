// WebMCP registration scope for openmv7.com.
//
// One batch for the whole (single-page) site. Telemetry is off: the site's own
// promise is "no cloud, no telemetry", and the tools must not undercut it.
import { registerTools } from '@nekuda/webmcp-sdk';
import { askSite } from './ask_site.js';
import { getInstallOptions } from './get_install_options.js';

const reg = registerTools([askSite, getInstallOptions], { telemetry: false });

addEventListener('pagehide', () => reg.unregister(), { once: true });
