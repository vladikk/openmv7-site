// WebMCP registration scope for openmv7.com — one page, one batch, no auth states.
// `telemetry: false` keeps the SDK silent; index.html also sets
// `globalThis.__WEBMCP_TELEMETRY__ = false` before this module loads, which covers
// the page-level init event too. The site promises "no telemetry" — this honors it.
import { registerTools } from '@agentlane/webmcp';
import { askSite } from './tools/site.js';

const registration = registerTools([askSite], { telemetry: false });

addEventListener('pagehide', () => registration.unregister(), { once: true });
