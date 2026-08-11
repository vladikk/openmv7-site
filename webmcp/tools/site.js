// WebMCP tool — answers visitor questions from this page's own content.
//
// The site is one static document rendered by the DC runtime (support.js), so the
// document itself is the content source. Nothing here duplicates page copy:
//   - section prose comes from the rendered sections,
//   - FAQ answers come from the FAQPage JSON-LD (the accordion only ever renders
//     the one open answer, so the DOM is not a complete source),
//   - release facts come from the SoftwareApplication JSON-LD and the install
//     section, so the version and download URL can never drift from the page.
import { defineTool } from '@agentlane/webmcp';

const RENDER_TIMEOUT_MS = 5000;

// Sections whose prose is read from the rendered page, in page order.
const PAGE_SECTIONS = [
  { id: 'overview', title: 'Overview', anchor: '#top', selector: '#top > section' },
  { id: 'panel', title: 'The control panel', anchor: '#panel', selector: '#panel' },
  { id: 'features', title: 'Features', anchor: '#features', selector: '#features' },
  { id: 'local-first', title: 'Local-first', anchor: '#local', selector: '#local' },
  { id: 'install', title: 'Install', anchor: '#install', selector: '#install' },
];

// Function words are dropped before scoring. Without this the page's own marketing
// copy ("Your mic. Your machine.") makes a filler word like "your" match half the
// page, which would return hits for a question the site does not answer at all.
const STOPWORDS = new Set([
  'a', 'about', 'all', 'also', 'am', 'an', 'and', 'any', 'are', 'as', 'at', 'be',
  'been', 'but', 'by', 'can', 'could', 'did', 'do', 'does', 'for', 'from', 'get',
  'has', 'have', 'how', 'i', 'if', 'in', 'is', 'it', 'its', 'just', 'know', 'may',
  'me', 'might', 'must', 'my', 'need', 'needs', 'no', 'not', 'of', 'on', 'or', 'our',
  'please', 'should', 'so', 'tell', 'than', 'that', 'the', 'their', 'then', 'there',
  'they', 'this', 'to', 'us', 'use', 'using', 'want', 'was', 'we', 'were', 'what',
  'when', 'where', 'why', 'will', 'with', 'would', 'you', 'your', 'yours',
]);

// Vocabulary visitors use that the page's own copy does not, mapped onto the words
// it does. Purely a retrieval aid — never a source of answers.
const SYNONYMS = {
  cost: ['mit', 'license', 'open', 'source'],
  download: ['dmg', 'homebrew', 'brew'],
  // The page never uses the word "free" — it says MIT / open source.
  free: ['mit', 'license', 'open', 'source'],
  install: ['homebrew', 'brew', 'dmg', 'download'],
  linux: ['macos', 'apple', 'silicon'],
  price: ['mit', 'license', 'open', 'source'],
  privacy: ['telemetry', 'cloud', 'account', 'local', 'permissions'],
  private: ['telemetry', 'cloud', 'local'],
  record: ['audio', 'stream', 'control-plane'],
  requirements: ['macos', 'apple', 'silicon'],
  safe: ['telemetry', 'cloud', 'permissions', 'source'],
  shortcut: ['hotkey'],
  windows: ['macos', 'apple', 'silicon'],
};

function readText(el) {
  return (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
}

function rendered() {
  return PAGE_SECTIONS.every((s) => document.querySelector(s.selector));
}

async function waitForRender() {
  const deadline = Date.now() + RENDER_TIMEOUT_MS;
  while (!rendered()) {
    if (Date.now() > deadline) return false;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return true;
}

function structuredData() {
  const nodes = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((el) => {
    try {
      const parsed = JSON.parse(el.textContent || '');
      return parsed['@graph'] || [parsed];
    } catch {
      return [];
    }
  });
  const app = nodes.find((n) => n['@type'] === 'SoftwareApplication');
  const faq = nodes.find((n) => n['@type'] === 'FAQPage');
  if (!app || !faq) {
    throw new Error(
      'ask_site: the page is missing its SoftwareApplication or FAQPage JSON-LD — the content anchors this tool reads have changed.',
    );
  }
  return { app, faq };
}

function homebrewCommand() {
  for (const el of document.querySelectorAll('#install div')) {
    const text = readText(el);
    if (/^brew\s+install\b/.test(text)) return text;
  }
  return null;
}

function releaseFacts(app) {
  const offer = app.offers || {};
  const isFree = app.isAccessibleForFree === true || String(offer.price) === '0';
  return {
    version: app.softwareVersion,
    downloadUrl: app.downloadUrl,
    homebrew: homebrewCommand(),
    requirements: app.operatingSystem,
    license: app.license,
    price: isFree ? 'Free' : `${offer.price} ${offer.priceCurrency || ''}`.trim(),
  };
}

function chunks(faq) {
  const fromPage = PAGE_SECTIONS.map((section) => ({
    section: section.id,
    title: section.title,
    anchor: section.anchor,
    text: readText(document.querySelector(section.selector)),
  }));
  const fromFaq = (faq.mainEntity || []).map((entry) => ({
    section: 'faq',
    title: entry.name,
    anchor: '#faq',
    text: `${entry.name} ${entry.acceptedAnswer ? entry.acceptedAnswer.text : ''}`.trim(),
  }));
  return [...fromPage, ...fromFaq];
}

function escapeRe(term) {
  return term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function queryTerms(query) {
  const words = query.toLowerCase().match(/[a-z0-9+]+/g) || [];
  const terms = new Set();
  for (const word of words) {
    if (word.length < 2 || STOPWORDS.has(word)) continue;
    terms.add(word);
    for (const synonym of SYNONYMS[word] || []) terms.add(synonym);
  }
  return [...terms];
}

function scoreChunk(chunk, terms) {
  const title = chunk.title.toLowerCase();
  const body = chunk.text.toLowerCase();
  let total = 0;
  for (const term of terms) {
    // Prefix match on a word boundary, so "preset" hits "presets" and "install"
    // hits "installed".
    const re = new RegExp(`\\b${escapeRe(term)}`, 'g');
    const bodyHits = (body.match(re) || []).length;
    const titleHits = (title.match(re) || []).length;
    if (bodyHits || titleHits) total += 1 + Math.min(bodyHits, 4) * 0.5 + titleHits * 3;
  }
  return total;
}

export const askSite = defineTool({
  stableKey: 'site.ask',
  name: 'ask_site',
  title: 'Ask about OpenMV7',
  description:
    "Answer questions about OpenMV7 — the free, open-source macOS menu-bar app for the Shure MV7 microphone — from this page's own content. Use it for anything a visitor asks about the app: what it does; its features (one-click/hotkey mute, mic gain, EQ, limiter, compressor, monitor mix and volume, local presets, hot-plug, touch-panel lock, live sync); its local-first stance (no account, no telemetry, no cloud, no drivers, control-plane only); macOS and hardware requirements; licensing; how to install it (Homebrew, signed .dmg, or build from source); the current release version and download URL; and the FAQ (Shure affiliation, MOTIV coexistence, supported devices, permissions, where presets are stored). Returns the matching content sections as plain text with their on-page anchor links, plus current release facts (version, download URL, OS requirements, license). This is retrieval only — it composes no answer itself, and returns an explicit note when the page has nothing matching the question. Scrolls the page to the best-matching section so the visitor sees the source.",
  inputSchema: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: "The visitor's question or keywords, e.g. 'does it conflict with MOTIV?'",
      },
      limit: {
        type: 'integer',
        minimum: 1,
        maximum: 8,
        default: 4,
        description: 'Maximum number of content sections to return.',
      },
    },
    required: ['query'],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
  async execute({ query, limit }) {
    if (typeof query !== 'string' || !query.trim()) {
      throw new Error('ask_site: `query` must be a non-empty string.');
    }
    if (!(await waitForRender())) {
      throw new Error(
        `ask_site: the page content did not render within ${RENDER_TIMEOUT_MS}ms — the site content could not be read.`,
      );
    }

    const { app, faq } = structuredData();
    const release = releaseFacts(app);
    const terms = queryTerms(query);
    const matches = chunks(faq)
      .map((chunk) => ({ ...chunk, score: Math.round(scoreChunk(chunk, terms) * 100) / 100 }))
      .filter((chunk) => chunk.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.min(Math.max(Number(limit) || 4, 1), 8))
      .map((chunk) => ({ ...chunk, url: new URL(chunk.anchor, location.href).href }));

    if (matches.length === 0) {
      return {
        query,
        matches: [],
        release,
        note: 'No section of this site matches that question. openmv7.com is a single landing page covering what OpenMV7 does, its control panel, features, local-first stance, install options and FAQ — it holds no other content. Anything beyond that (source code, issues, changelog) lives at https://github.com/vladikk/openmv7.',
      };
    }

    document.querySelector(matches[0].anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return { query, matches, release };
  },
});
