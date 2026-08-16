// Build-time content bundle for the WebMCP tools.
//
// Mirrors the copy rendered by index.html so `ask_site` can answer from the
// site's own words without scraping the DOM. Keep in sync when index.html copy
// changes — the anchors below must stay valid section ids on the page.

export const SITE = {
  name: 'OpenMV7',
  url: 'https://openmv7.com/',
  tagline: 'Native menu-bar control for your Shure MV7 — no MOTIV, no drivers, no cloud.',
  version: '0.1.1',
  requirements: 'macOS 14 (Sonoma) or later, Apple Silicon',
  license: 'MIT',
  repository: 'https://github.com/vladikk/openmv7',
  issues: 'https://github.com/vladikk/openmv7/issues',
};

export const INSTALL_METHODS = [
  {
    id: 'homebrew',
    title: 'Homebrew',
    recommended: true,
    summary: 'One command, auto-updates with the rest of your casks.',
    command: 'brew install --cask vladikk/tap/openmv7',
  },
  {
    id: 'dmg',
    title: 'Download .dmg',
    recommended: false,
    summary: 'Grab the signed, notarized disk image and drag to Applications.',
    url: 'https://github.com/vladikk/openmv7/releases/download/v0.1.1/OpenMV7-0.1.1.dmg',
  },
  {
    id: 'source',
    title: 'Build from source',
    recommended: false,
    summary: 'Clone the repo and build with Xcode — MIT-licensed, PRs welcome.',
    command: 'git clone https://github.com/vladikk/openmv7',
  },
];

// Every searchable chunk of the page. `anchor` is the on-page section id.
export const SECTIONS = [
  {
    id: 'overview',
    title: 'What OpenMV7 is',
    anchor: 'top',
    keywords: ['what is', 'overview', 'openmv7', 'shure', 'mv7', 'menu bar', 'macos', 'app', 'free', 'open source', 'mit'],
    text:
      'OpenMV7 is a native macOS menu-bar app for the Shure MV7 microphone. No MOTIV. No drivers. No cloud. ' +
      'It is a calm, native app that lives in your menu bar and controls the mic directly: one-click mute, gain, EQ, ' +
      'monitor mix, and local presets. Independent, open source, MIT-licensed, and free. Requires macOS 14+ on Apple Silicon.',
  },
  {
    id: 'menu-bar',
    title: 'The menu-bar glyph',
    anchor: 'panel',
    keywords: ['menu bar', 'icon', 'glyph', 'mute', 'unmute', 'green', 'red', 'click', 'hotkey', 'status'],
    text:
      'The mic glyph lives in your menu bar — green when live, red the instant you mute. One glance tells you your state. ' +
      'Left-click to toggle mute. Right-click for the full control panel.',
  },
  {
    id: 'control-panel',
    title: 'The control panel',
    anchor: 'panel',
    keywords: ['panel', 'controls', 'serial', 'identify', 'preset', 'auto level', 'manual', 'monitor mix', 'monitor volume', 'settings', 'firmware'],
    text:
      'Header and green dot: live connection status plus your mic’s serial number. ' +
      'Click the "Shure MV7" name to identify — the mic blinks its LEDs. ' +
      'The "Mic is Live" bar is the primary action, front and center: one click to mute, or bind a global hotkey. ' +
      'Preset dropdown: save and recall named configurations, stored as local JSON, no cloud. ' +
      'Auto Level / Manual switches the mic’s actual DSP mode, not just the view. ' +
      'Monitor Mix slider blends mic vs. computer playback in your headphones. ' +
      'Monitor Volume slider sets headphone output level — MOTIV buried this on the mic; here it is one drag away. ' +
      'The gear and quit footer holds settings, shortcuts, and the live firmware version.',
  },
  {
    id: 'gain-dsp',
    title: 'Gain, EQ, limiter and compressor',
    anchor: 'panel',
    keywords: ['gain', 'db', 'eq', 'equalizer', 'limiter', 'compressor', 'dsp', 'processing', 'mic setup', 'tone', 'mic position'],
    text:
      'Mic Gain runs 0 to +36 dB in 0.5 dB steps, with exact numeric entry. ' +
      'EQ, Limiter, and Compressor give you the full MOTIV Mic-Setup toolkit, plus mic position and tone.',
  },
  {
    id: 'features',
    title: 'Features',
    anchor: 'features',
    keywords: ['features', 'mute', 'hotkey', 'hud', 'dsp', 'monitor mix', 'volume', 'presets', 'export', 'import', 'sync', 'hot-plug', 'lock', 'identify'],
    text:
      'One-click / hotkey mute: toggle from the menu bar or a global hotkey; the icon color shows live vs. muted, with an on-screen HUD. ' +
      'Full DSP control: gain, EQ, limiter, compressor, mic position and tone — the complete Mic-Setup toolkit. ' +
      'Monitor mix and volume: crossfade mic against computer playback and set headphone output, all from the panel. ' +
      'Local presets: save, recall, export and import named configs as human-readable JSON. No cloud, ever. ' +
      'Live sync: reflects changes from the mic’s touch panel or other apps within about 100ms. ' +
      'Hot-plug and lock: auto-connect on plug-in, lock the mic’s touch panel, and blink Identify LEDs.',
  },
  {
    id: 'local-first',
    title: 'Local-first and privacy',
    anchor: 'local',
    keywords: ['privacy', 'local', 'cloud', 'telemetry', 'account', 'sign in', 'tracking', 'offline', 'daemon', 'permissions', 'audio', 'record', 'open source'],
    text:
      'OpenMV7 is a control plane — it talks to the mic over USB and stays out of everything else. No servers, no sign-in, no background daemons. ' +
      'No account. No telemetry. No cloud sync. No drivers or helper processes. No special permissions. ' +
      'Presets are human-readable local JSON. Open source (MIT). ' +
      'Control-plane only — it never opens your audio stream.',
  },
  {
    id: 'hardware',
    title: 'What it does to the mic hardware',
    anchor: 'features',
    keywords: ['hardware', 'touch panel', 'lock', 'led', 'identify', 'headphone jack', 'usb', 'usb-c', 'usb-hid', 'drivers'],
    text:
      'Touch panel: OpenMV7 can lock the mic’s touch panel so settings can’t be nudged mid-recording. ' +
      'LED bar: "Identify" blinks these LEDs so you know exactly which mic you’re controlling. ' +
      'Headphone jack: monitor mix and volume drive the mic’s own headphone output. ' +
      'USB-C port: talks to the mic directly over USB-HID — no drivers, no audio stream opened.',
  },
  {
    id: 'install',
    title: 'Installing OpenMV7',
    anchor: 'install',
    keywords: ['install', 'download', 'homebrew', 'brew', 'cask', 'dmg', 'build', 'source', 'xcode', 'update', 'requirements', 'apple silicon'],
    text:
      'Up and running in a minute. macOS 14+ on Apple Silicon. Coexists with — or replaces — Shure’s MOTIV app. ' +
      'Recommended: Homebrew — brew install --cask vladikk/tap/openmv7 — one command, auto-updates with the rest of your casks. ' +
      'Direct: download the signed, notarized .dmg and drag to Applications. ' +
      'For tinkerers: git clone https://github.com/vladikk/openmv7 and build with Xcode — MIT-licensed, PRs welcome.',
  },
  {
    id: 'faq-shure',
    title: 'Are you affiliated with Shure?',
    anchor: 'faq',
    keywords: ['shure', 'affiliated', 'official', 'endorsed', 'trademark', 'independent'],
    text:
      'No. OpenMV7 is an independent, open-source project. It is not affiliated with, or endorsed by, Shure in any way. ' +
      'Shure, MV7, and MOTIV are trademarks of their respective owners.',
  },
  {
    id: 'faq-devices',
    title: 'Which devices are supported?',
    anchor: 'faq',
    keywords: ['devices', 'supported', 'mv7', 'mv7+', 'mv7x', 'compatible', 'models', 'microphone'],
    text: 'The Shure MV7. The MV7+ and other models are not tested.',
  },
  {
    id: 'faq-motiv',
    title: 'Do I need MOTIV — will they conflict?',
    anchor: 'faq',
    keywords: ['motiv', 'conflict', 'uninstall', 'same time', 'together', 'shure app'],
    text:
      'The app cannot work simultaneously with MOTIV. MOTIV can stay installed, but the two can’t control the mic at the same time — run one at a time.',
  },
  {
    id: 'faq-audio',
    title: 'Does it record or process my audio?',
    anchor: 'faq',
    keywords: ['record', 'recording', 'audio', 'stream', 'process', 'listen', 'privacy'],
    text:
      'No. OpenMV7 is control-plane only — it changes settings over USB-HID and never opens or touches your audio stream.',
  },
  {
    id: 'faq-permissions',
    title: 'What permissions does it need?',
    anchor: 'faq',
    keywords: ['permissions', 'microphone access', 'accessibility', 'full disk', 'privacy settings', 'tcc'],
    text:
      'Nothing unusual — no microphone-recording permission, no accessibility, no full-disk access. It only needs to talk to the USB device.',
  },
  {
    id: 'faq-presets',
    title: 'Where are presets stored and how do I back them up?',
    anchor: 'faq',
    keywords: ['presets', 'stored', 'backup', 'export', 'import', 'json', 'application support', 'sync', 'git'],
    text:
      'As plain JSON files in your Application Support folder. Copy them anywhere, commit them to a repo, or use export/import in the app.',
  },
  {
    id: 'faq-requirements',
    title: 'What are the macOS requirements?',
    anchor: 'faq',
    keywords: ['requirements', 'macos', 'sonoma', 'version', 'apple silicon', 'intel', 'm1', 'm2', 'supported os'],
    text: 'macOS 14 (Sonoma) or later on Apple Silicon.',
  },
  {
    id: 'project',
    title: 'Licensing, source and support',
    anchor: 'top',
    keywords: ['license', 'mit', 'source', 'github', 'repo', 'issues', 'bug', 'contribute', 'pr', 'author', 'credits', 'mv7config', 'price', 'cost', 'free'],
    text:
      'OpenMV7 is MIT-licensed and free — see LICENSE. Copyright (c) 2026 Vlad Khononov. ' +
      'The source lives at https://github.com/vladikk/openmv7 and bugs go to https://github.com/vladikk/openmv7/issues. ' +
      'The USB-HID protocol work is thanks to the mv7config project. ' +
      'Not affiliated with, or endorsed by, Shure.',
  },
];
