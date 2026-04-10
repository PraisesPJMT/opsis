# 🌌 Aether New Tab

A beautiful, fully customizable new tab dashboard — built with React + Vite + TypeScript + TailwindCSS. Works in Chrome, Edge, and Firefox.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔍 Search Bar | Center of the page. Switch engines via dropdown (Google, Bing, DuckDuckGo, YouTube, GitHub + custom). |
| 🕐 Clock | Digital or analog. Toggle in settings. |
| 🤖 AI Chat shortcuts | Top-left icon dock. Toggle ChatGPT, Gemini, Copilot, Claude, Perplexity, Grok. |
| 🔖 Bookmarks | Bottom-left favicon grid. Pre-filled with dev favorites. Add/remove in settings. |
| 💬 Quotes | Top-right rotating quote panel with configurable duration. |
| ⚙️ Settings | Bottom-right cog → side-tabbed settings panel: Appearance, Search, Clock, AI Chats, Bookmarks, Quotes. |
| 🎨 Themes | Light / Dark / System. 10 accent colors. Custom background image URL. |

All settings persist via `localStorage`.

---

## 🗂 Project Structure

```
newtab-extension/
├── public/
│   ├── manifest.json          # Chrome/Edge MV3 manifest
│   ├── manifest-firefox.json  # Firefox MV2 manifest
│   └── icons/                 # Extension icons (16, 48, 128px)
├── src/
│   ├── components/
│   │   ├── SearchBar.tsx
│   │   ├── Clock.tsx
│   │   ├── AIChats.tsx
│   │   ├── Bookmarks.tsx
│   │   ├── Quotes.tsx
│   │   ├── SettingsPanel.tsx
│   │   └── settings/
│   │       ├── AppearanceTab.tsx
│   │       ├── SearchTab.tsx
│   │       ├── ClockTab.tsx
│   │       ├── AIChatsTab.tsx
│   │       ├── BookmarksTab.tsx
│   │       └── QuotesTab.tsx
│   ├── hooks/
│   │   └── useSettings.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── defaults.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css              # Tailwind + CSS variables (theme tokens)
├── newtab.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── build.sh
```

---

## 🚀 Development

```bash
# Install dependencies
npm install

# Start dev server (open http://localhost:5173/newtab.html)
npm run dev
```

> Note: In dev mode, browser extension APIs (like `chrome.storage`) are not available. Settings fall back to `localStorage`, which works fine.

---

## 📦 Building

### Option A – Automated (recommended)

```bash
chmod +x build.sh
./build.sh
```

This produces:
- `dist-chrome/` + `aether-chrome.zip`
- `dist-firefox/` + `aether-firefox.zip`

### Option B – Manual

```bash
# Chromium (Chrome / Edge) — Manifest V3
npm run build
cp public/manifest.json dist-chrome/manifest.json

# Firefox — Manifest V2
npm run build:firefox
cp public/manifest-firefox.json dist-firefox/manifest.json
```

---

## 🌐 Loading the Extension

### Chrome / Edge

1. Go to `chrome://extensions` (or `edge://extensions`)
2. Enable **Developer Mode** (toggle, top-right)
3. Click **Load unpacked**
4. Select the `dist-chrome/` folder
5. Open a new tab — enjoy! ✨

### Firefox

**Temporary (for testing):**
1. Go to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…**
3. Select `dist-firefox/manifest.json`

**Permanent (via `.zip`):**
1. Go to `about:addons`
2. Click the gear icon → **Install Add-on From File…**
3. Select `aether-firefox.zip`

> Firefox requires extensions to be signed for permanent installation outside of Developer Edition. Use the temporary method for local testing.

---

## 🎨 Theming

Theme tokens live entirely in `src/index.css` as CSS custom properties:

```css
:root {
  --accent: #6366f1;       /* base accent */
  --accent-light: #818cf8;
  --accent-dark: #4338ca;
  --bg: #f0f0ed;
  --surface: rgba(255,255,255,0.65);    /* glassmorphism panels */
  --surface-2: rgba(255,255,255,0.45);
  --on-surface: #1a1a1a;
  --on-surface-muted: #6b7280;
}

.dark {
  --bg: #0f0f13;
  --surface: rgba(255,255,255,0.06);
  /* ... */
}
```

Tailwind classes reference these via `tailwind.config.js`:
```js
colors: {
  accent: 'var(--accent)',
  surface: 'var(--surface)',
  // ...
}
```

Accent color values are updated live from `src/hooks/useSettings.ts` via `document.documentElement.style.setProperty(...)`.

---

## 🛠 Customizing

### Add a new AI chat
Edit `DEFAULT_AI_CHATS` in `src/utils/defaults.ts`:
```ts
{
  id: "mistral",
  name: "Mistral",
  url: "https://chat.mistral.ai",
  icon: "https://chat.mistral.ai/favicon.ico",
  color: "#ff7000",
  enabled: false,
},
```

### Add a new quote
Edit `DEFAULT_QUOTES` in `src/utils/defaults.ts`.

### Add a new accent color
1. Add to `ACCENTS` in `AppearanceTab.tsx`
2. Add to `accentMap` in `useSettings.ts`

---

## 📋 Browser Compatibility

| Browser | Manifest | Status |
|---|---|---|
| Chrome 88+ | MV3 | ✅ Full support |
| Edge 88+ | MV3 | ✅ Full support |
| Firefox 109+ | MV2 | ✅ Full support |
| Safari | MV3 | ⚠️ Untested (requires Xcode build step) |

---

## 📄 License

MIT — do whatever you like.
