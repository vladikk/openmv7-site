```js
import { defineTool } from '@nekuda/webmcp-sdk';
import { SECTIONS } from './content.js';

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'any', 'are', 'as', 'at', 'be', 'by', 'can', 'do', 'does', 'for', 'from',
  'has', 'have', 'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'the', 'this',
  'to', 'what', 'when', 'where', 'which', 'will', 'with', 'you', 'your',
]);

/** Split a query into scoreable terms. `+` is kept so "MV7+" stays distinct from "MV7". */
function tokenize(text) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9+]+/)
    .filter((term) => term.length > 1 && !STOP_WORDS.has(term));
}

function countOccurrences(haystack, term) {
  return haystack.split(term).length - 1;
}

/** Title and keyword hits weigh more than body hits — they are what the section is *about*. */
function scoreSection(section, terms) {
  const title = section.title.toLowerCase();
  const keywords = section.keywords.join(' ');
  const text = section.text.toLowerCase();

  let score = 0;
  for (const term of terms) {
    if (title.includes(term)) score += 3;
    if (keywords.includes(term)) score += 3;
    score += Math.min(countOccurrences(text, term), 3);
  }
  return score;
}

export const askSite = defineTool({
  stableKey: 'site.ask',
  name: 'ask_site',
  title: 'Ask openmv7.com',
  description:
    "Answer a visitor's question about OpenMV7 from this site's own copy — what the app does, the control-panel walkthrough, the local-first and privacy claims, install options, macOS requirements, licensing, Shure affiliation and the full FAQ. Use it whenever the user asks what OpenMV7 is, whether it fits their setup, or anything else this page already explains, instead of reading the rendered page. Returns the matching sections with their heading, text and on-page anchor, and scrolls the page to the best match. If nothing matches, returns an empty list with a note saying so.",
  inputSchema: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: 'The visitor\'s question or keywords, e.g. "does it work with MOTIV" or "presets".',
      },
      limit: {
        type: 'integer',
        minimum: 1,
        maximum: 10,
        default: 5,
        description: 'Maximum number of matching sections to return.',
      },
    },
    required: ['query'],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
  async execute({ query, limit }) {
    if (typeof query !== 'string' || query.trim() === '') {
      throw new Error('ask_site: query must be a non-empty string.');
    }

    const terms = tokenize(query);
    const max = Math.min(Math.max(limit ?? 5, 1), 10);

    const matches = SECTIONS.map((section) => ({ section, score: scoreSection(section, terms) }))
      .filter((hit) => hit.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, max);

    if (matches.length === 0) {
      return {
        query,
        matches: [],
        note: 'openmv7.com has no content matching that question. The site covers the app itself: features, the control panel, local-first/privacy, install options and the FAQ.',
      };
    }

    const best = matches[0].section;
    const anchorEl = document.getElementById(best.anchor);
    if (!anchorEl) {
      throw new Error(
        `ask_site: page anchor #${best.anchor} is missing — webmcp/content.js is out of sync with index.html.`,
      );
    }
    anchorEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

    return {
      query,
      scrolledTo: `#${best.anchor}`,
      matches: matches.map(({ section }) => ({
        title: section.title,
        anchor: `#${section.anchor}`,
        text: section.text,
      })),
    };
  },
});
```
