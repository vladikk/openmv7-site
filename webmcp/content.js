/**
 * Content bundle for the WebMCP tools — a hand-maintained mirror of the copy in
 * index.html, so an agent answers from the site's own words without scraping the
 * rendered page.
 *
 * KEEP IN SYNC: when you edit the copy, the release version or the download URL
 * in index.html, update the matching entry here too. Nothing checks this for you.
 */

/** Current release, mirroring the install section and the JSON-LD in index.html. */
export const RELEASE = {
  version: '0.1.1',
  requirements: 'macOS 14 (Sonoma) or later, on Apple Silicon.',
  license: 'MIT',
  price: 'Free and open source.',
};

/** The three install paths shown in the #install section, in the page's order. */
export const INSTALL_OPTIONS = [
  {
    method: 'homebrew',
    label: 'Homebrew',
    recommended: true,
    summary: 'One command, auto-updates with the rest of your casks.',
    command: 'brew install --cask vladikk/tap/openmv7',
  },
  {
    method: 'dmg',
    label: 'Download .dmg',
    recommended: false,
    summary: 'Grab the signed, notarized disk image and drag to Applications.',
    url: 'https://github.com/vladikk/openmv7/releases/download/v0.1.1/OpenMV7-0.1.1.dmg',
  },
  {
    method: 'source',
    label: 'Build from source',
    recommended: false,
    summary: 'Clone the repo and build with Xcode — MIT-licensed, PRs welcome.',
    command: 'git clone https://github.com/vladikk/openmv7',
  },
];

/**
 * Searchable sections of the page. `anchor` is an element id that exists in
 * index.html; `keywords` carries wording a visitor may use that the copy itself
 * does not contain.
 */
export const SECTIONS = [
  {
    id: 'overview',
    anchor: 'top',
    title: 'What OpenMV7 is',
    keywords: ['what is', 'overview', 'summary', 'menu bar', 'macos app', 'shure mv7', 'open source', 'free', 'price', 'cost', 'mit'],
    text:
      'Native menu-bar control for your Shure MV7. No MOTIV. No drivers. No cloud. A calm, native macOS app that lives in your menu bar and controls the mic directly. ' +
      'Independent, open source, MIT-licensed. Native and lightweight, local-first, full device control. macOS 14+, Apple Silicon.',
  },
  {
    id: 'panel-menubar',
    anchor: 'panel',
    title: 'The menu-bar glyph',
    keywords: ['menu bar', 'icon', 'glyph', 'mute', 'click', 'right click', 'status'],
    text:
      'The mic glyph lives in your menu bar — green when live, red the instant you mute. One glance tells you your state. ' +
      'Left-click to toggle mute. Right-click for the full control panel.',
  },
  {
    id: 'panel-tour',
    anchor: 'panel',
    title: 'The control panel, part by part',
    keywords: ['control panel', 'walkthrough', 'tour', 'ui', 'interface', 'preset dropdown', 'monitor mix', 'identify'],
    text:
      'A quick tour of the app — from the glyph in your menu bar to the full DSP toolkit. ' +
      'Header and green dot: live connection status plus your mic’s serial number. ' +
      '"Shure MV7" name: click the name to identify — the mic blinks its LEDs. ' +
      '"Mic is Live" bar: the primary action, front and center. One click to mute; bind a global hotkey too. ' +
      'Preset dropdown: save and recall named configurations — stored as local JSON, no cloud. ' +
      'Auto Level / Manual: switches the mic’s actual DSP mode, not just the view. ' +
      'Monitor Mix slider: blend mic vs. computer playback in your headphones. ' +
      'Monitor Volume slider: headphone output level — MOTIV buried this on the mic; here it’s one drag away. ' +
      'Gear and Quit footer: settings, shortcuts, and live firmware version.',
  },
  {
    id: 'panel-dsp',
    anchor: 'panel',
    title: 'Gain and processing controls',
    keywords: ['gain', 'db', 'eq', 'equalizer', 'limiter', 'compressor', 'dsp', 'mic setup'],
    text:
      'Mic Gain: 0 to +36 dB in 0.5 dB steps, with exact numeric entry. ' +
      'EQ, Limiter, and Compressor — the full MOTIV Mic-Setup toolkit.',
  },
  {
    id: 'features',
    anchor: 'features',
    title: 'Features',
    keywords: ['features', 'hotkey', 'shortcut', 'monitor mix', 'presets', 'sync', 'hot plug', 'lock', 'what can it do'],
    text:
      'The full mic, under your control. ' +
      'One-click / hotkey mute: toggle from the menu bar or a global hotkey. The icon color shows live vs. muted, with an on-screen HUD. ' +
      'Full DSP control: gain, EQ, limiter, compressor, mic position and tone — the complete Mic-Setup toolkit. ' +
      'Monitor mix and volume: crossfade mic against computer playback and set headphone output — all from the panel. ' +
      'Local presets: save, recall, export and import named configs as human-readable JSON. No cloud, ever. ' +
      'Live sync: reflects changes from the mic’s touch panel or other apps within ~100ms. ' +
      'Hot-plug and lock: auto-connect on plug-in, lock the mic’s touch panel, and blink Identify LEDs.',
  },
  {
    id: 'local-first',
    anchor: 'local',
    title: 'Local-first, privacy and data',
    keywords: ['privacy', 'telemetry', 'tracking', 'cloud', 'account', 'sign in', 'login', 'offline', 'data', 'security', 'daemon'],
    text:
      'Your mic. Your machine. Nothing else. OpenMV7 is a control plane — it talks to the mic over USB and stays out of everything else. ' +
      'No servers, no sign-in, no background daemons. No account. No telemetry. No cloud sync. No drivers or helper processes. ' +
      'No special permissions. Presets are human-readable local JSON. Open source (MIT). ' +
      'Control-plane only — never opens your audio stream.',
  },
  {
    id: 'hardware',
    anchor: 'panel',
    title: 'What it does with the hardware',
    keywords: ['touch panel', 'led', 'headphone jack', 'usb', 'usb-c', 'hid', 'hardware'],
    text:
      'Touch panel: OpenMV7 can lock the mic’s touch panel so settings can’t be nudged mid-recording. ' +
      'LED bar: "Identify" blinks these LEDs so you know exactly which mic you’re controlling. ' +
      'Headphone jack: monitor mix and volume drive the mic’s own headphone output. ' +
      'USB-C port: talks to the mic directly over USB-HID — no drivers, no audio stream opened.',
  },
  {
    id: 'install',
    anchor: 'install',
    title: 'Install and requirements',
    keywords: ['install', 'download', 'homebrew', 'brew', 'dmg', 'build', 'source', 'setup', 'update', 'requirements', 'macos', 'apple silicon', 'version'],
    text:
      'Up and running in a minute. macOS 14+ · Apple Silicon. Coexists with — or replaces — Shure’s MOTIV app. ' +
      'Homebrew (recommended): one command, auto-updates with the rest of your casks — brew install --cask vladikk/tap/openmv7. ' +
      'Download .dmg: grab the signed, notarized disk image and drag to Applications. ' +
      'Build from source: clone the repo and build with Xcode — MIT-licensed, PRs welcome.',
  },
  {
    id: 'faq-shure',
    anchor: 'faq',
    title: 'FAQ: Are you affiliated with Shure?',
    keywords: ['shure', 'affiliated', 'official', 'endorsed', 'trademark'],
    text: 'No. OpenMV7 is an independent, open-source project. It is not affiliated with, or endorsed by, Shure in any way.',
  },
  {
    id: 'faq-devices',
    anchor: 'faq',
    title: 'FAQ: Which devices are supported?',
    keywords: ['supported', 'devices', 'mv7+', 'mv7 plus', 'compatible', 'models', 'sm7b'],
    text: 'The Shure MV7. The MV7+ and other models are not tested.',
  },
  {
    id: 'faq-motiv',
    anchor: 'faq',
    title: 'FAQ: Do I need MOTIV — will they conflict?',
    keywords: ['motiv', 'conflict', 'replace', 'uninstall', 'same time'],
    text:
      'The app cannot work simultaneously with MOTIV. MOTIV can stay installed, but the two can’t control the mic at the same time — run one at a time.',
  },
  {
    id: 'faq-audio',
    anchor: 'faq',
    title: 'FAQ: Does it record or process my audio?',
    keywords: ['record', 'recording', 'audio stream', 'process', 'listen', 'privacy'],
    text:
      'No. OpenMV7 is control-plane only — it changes settings over USB-HID and never opens or touches your audio stream.',
  },
  {
    id: 'faq-permissions',
    anchor: 'faq',
    title: 'FAQ: What permissions does it need?',
    keywords: ['permissions', 'accessibility', 'full disk access', 'microphone permission', 'tcc'],
    text:
      'Nothing unusual — no microphone-recording permission, no accessibility, no full-disk access. It only needs to talk to the USB device.',
  },
  {
    id: 'faq-presets',
    anchor: 'faq',
    title: 'FAQ: Where are presets stored / how do I back them up?',
    keywords: ['presets', 'backup', 'export', 'import', 'json', 'application support', 'sync'],
    text:
      'As plain JSON files in your Application Support folder. Copy them anywhere, commit them to a repo, or use export/import in the app.',
  },
  {
    id: 'faq-requirements',
    anchor: 'faq',
    title: 'FAQ: What are the macOS requirements?',
    keywords: ['requirements', 'macos', 'sonoma', 'apple silicon', 'intel', 'version', 'system'],
    text: 'macOS 14 (Sonoma) or later on Apple Silicon.',
  },
  {
    id: 'source-license',
    anchor: 'local',
    title: 'Source, license and credits',
    keywords: ['github', 'source code', 'repo', 'license', 'mit', 'issues', 'contribute', 'author', 'mv7config'],
    text:
      'The source is on GitHub at https://github.com/vladikk/openmv7 — MIT-licensed, PRs and issues welcome. ' +
      'USB-HID protocol thanks to the mv7config project. Copyright (c) 2026 Vlad Khononov. ' +
      'Not affiliated with, or endorsed by, Shure. Shure, MV7, and MOTIV are trademarks of their respective owners.',
  },
];
