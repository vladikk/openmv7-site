# ask_site — `webmcp/ask_site.js`

Keyword-matched retrieval over the build-time content bundle in `webmcp/content.js` (the site is static — no search API to wrap). Registered on every load from `webmcp/entry.js`.

Static check: `bun build webmcp/entry.js --target browser` bundles clean; logic smoke test routes MOTIV / audio / requirements / presets / EQ / license questions to the right sections, and off-topic queries return an empty list plus the note.

```js
import { defineTool } from '@nekuda/webmcp-sdk';
import { SECTIONS, SITE } from './content.js';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'are', 'you', 'your', 'can', 'does', 'did', 'has', 'have',
  'how', 'what', 'when', 'where', 'which', 'who', 'why', 'with', 'from', 'this',
  'that', 'there', 'they', 'its', 'was', 'were', 'will', 'would', 'about', 'into',
  'any', 'all', 'not', 'but', 'get', 'got', 'use', 'using', 'need', 'want', 'app',
  'in', 'on', 'at', 'as', 'be', 'by', 'do', 'if', 'is', 'it', 'me', 'my', 'of',
  'or', 'so', 'to', 'up', 'us', 'we',
]);

// Tokens match at a word start, so "installing" hits the "install" copy while a
// short accidental token can no longer match inside an unrelated word.
function tokenize(query) {
  return query
    .toLowerCase()
    .split(/[^a-z0-9+.]+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
    .map((t) => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'g'));
}

function countMatches(haystack, pattern) {
  pattern.lastIndex = 0;
  let count = 0;
  while (pattern.exec(haystack) !== null) count += 1;
  return count;
}

function scoreSection(section, patterns) {
  const title = section.title.toLowerCase();
  const keywords = section.keywords.join(' ').toLowerCase();
  const text = section.text.toLowerCase();
  let score = 0;
  for (const pattern of patterns) {
    score += countMatches(title, pattern) * 3;
    score += countMatches(keywords, pattern) * 2;
    score += countMatches(text, pattern);
  }
  return score;
}

export const askSite = defineTool({
  stableKey: 'site.ask',
  name: 'ask_site',
  title: 'Ask about OpenMV7',
  description:
    "Answer questions about OpenMV7 from this site's own content — what the app does, the control-panel walkthrough, the feature list, its local-first and privacy claims, install options, macOS requirements, licensing, and the full FAQ. Use this whenever someone asks anything about OpenMV7, the Shure MV7 microphone it controls, or how it relates to Shure's MOTIV app. Returns the matching content sections with their titles, text, and the on-page anchor for each so you can point the user at the right part of the page; if nothing matches, returns an empty list plus a note saying the site has no content on that topic.",
  inputSchema: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: "What the visitor wants to know, in their own words.",
        minLength: 1,
      },
      limit: {
        type: 'integer',
        description: 'How many content sections to return at most. Defaults to 5.',
        minimum: 1,
        maximum: 10,
        default: 5,
      },
    },
    required: ['query'],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
  async execute({ query, limit }) {
    if (typeof query !== 'string' || query.trim() === '') {
      throw new Error('ask_site: `query` must be a non-empty string');
    }
    if (!Array.isArray(SECTIONS) || SECTIONS.length === 0) {
      throw new Error('ask_site: the site content bundle is empty — nothing to answer from');
    }

    const max = Math.min(Math.max(Number.isInteger(limit) ? limit : 5, 1), 10);
    const tokens = tokenize(query);

    const scored = SECTIONS
      .map((section) => ({ section, score: scoreSection(section, tokens) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.section.id.localeCompare(b.section.id))
      .slice(0, max);

    const results = scored.map(({ section, score }) => ({
      id: section.id,
      title: section.title,
      text: section.text,
      anchor: `#${section.anchor}`,
      url: `${SITE.url}#${section.anchor}`,
      score,
    }));

    const response = { query, source: SITE.url, results };
    if (results.length === 0) {
      response.note =
        `openmv7.com has no content matching "${query}". The site covers OpenMV7 itself: what the app does, ` +
        'the control panel, features, its local-first and privacy claims, install options, requirements, and the FAQ. ' +
        `Anything outside that — including how to use the Shure MV7 hardware itself — is not on this page; ${SITE.repository} is the project's source and issue tracker.`;
    }
    return response;
  },
});
```
