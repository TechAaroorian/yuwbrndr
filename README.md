<p align="center">
  <a href="https://techaaroorian.github.io/yuwbrndr/">
    <img src="public/yuwbrndr-logo.svg" alt="Yuwbrndr Logo" width="96" height="96" />
  </a>
</p>

<h1 align="center">Yuwbrndr</h1>

<p align="center">
  <strong>Design by Code · Design to All</strong><br />
  An open-source, browser-native studio for turning AI-generated or hand-written HTML, Tailwind CSS, and Rough.js into razor-sharp social graphics and multi-slide LinkedIn carousels.
</p>

<p align="center">
  <a href="https://techaaroorian.github.io/yuwbrndr/"><img src="https://img.shields.io/badge/Live%20Studio-Try%20Now-6366f1?style=flat-square" alt="Live Demo" /></a>
  <a href="https://github.com/TechAaroorian/yuwbrndr/actions/workflows/ci.yml"><img src="https://github.com/TechAaroorian/yuwbrndr/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI Status" /></a>
  <a href="https://github.com/TechAaroorian/yuwbrndr/stargazers"><img src="https://img.shields.io/github/stars/TechAaroorian/yuwbrndr?style=flat-square&logo=github&color=eab308" alt="GitHub Stars" /></a>
  <a href="https://github.com/TechAaroorian/yuwbrndr/network/members"><img src="https://img.shields.io/github/forks/TechAaroorian/yuwbrndr?style=flat-square&logo=github&color=8b5cf6" alt="GitHub Forks" /></a>
  <a href="https://github.com/TechAaroorian/yuwbrndr/issues"><img src="https://img.shields.io/github/issues/TechAaroorian/yuwbrndr?style=flat-square&logo=github" alt="Open Issues" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/Tests-51%20Passed%20(Vitest)-10b981?style=flat-square" alt="Tests: 51 Passed (Vitest)" />
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square" alt="PRs Welcome" /></a>
</p>

<p align="center">
  <a href="https://techaaroorian.github.io/yuwbrndr/"><strong>Launch Live Studio »</strong></a>
  ·
  <a href="https://github.com/TechAaroorian/yuwbrndr/issues/new/choose">Report Bug</a>
  ·
  <a href="https://github.com/TechAaroorian/yuwbrndr/issues/new/choose">Request Feature</a>
  ·
  <a href="https://github.com/TechAaroorian/yuwbrndr/discussions">Discussions</a>
</p>

---

<p align="center">
  <img src="public/demo.gif" alt="Yuwbrndr Studio - Interactive Demo" width="100%" />
</p>

## Dark & Light Studio

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Yuwbrndr Dark Mode](public/screenshots/dark.png) | ![Yuwbrndr Light Mode](public/screenshots/light.png) |

---

## Why Yuwbrndr?

AI image generators are terrible at exact spelling, crisp code typography, and structured diagrams—one typo means re-rolling the entire image. Meanwhile, **LLMs (ChatGPT, Claude, Gemini, Cursor) are great at writing HTML, Tailwind, and SVG.**

Yuwbrndr is the **missing visual studio for code-first and AI-generated graphics**:

1. **Zero-Typo Editing in 16ms**: Edit any string, badge, or API route directly in CodeMirror instead of re-rolling an AI prompt slot machine.
2. **BYO-AI, Zero Token Limits**: Copy a structured prompt using the built-in AI Prompt Generator, paste it into any LLM you already use, drop the HTML back in, and export—no API keys, subscriptions, or credits.
3. **Beyond "AI Slop" (Rough.js)**: Built-in [Rough.js](https://roughjs.com/) creates organic, hand-drawn whiteboard diagrams with sketchy hatched fills that feel human and authentic.
4. **Multi-Slide Carousels in 1 Click**: Build up to 6 structured slides and export directly to a **multi-page high-DPI PDF** (for LinkedIn) or a **ZIP of numbered PNGs** (for X/Twitter threads).
5. **Zero-Server URL Sharing**: Your design (code, aspect ratio, theme) is compressed client-side into the URL hash with native `CompressionStream` (`#share=v1z...`). No backend, no accounts, no tracking.

---

## How It Compares

| Feature | Yuwbrndr | AI Image Generators | Canva / Figma | Carbon / Ray.so |
| :--- | :---: | :---: | :---: | :---: |
| **Exact, editable text** | ✅ Instant | ❌ Typo-prone | ✅ | ✅ (code only) |
| **BYO-AI (HTML/Tailwind input)** | ✅ Built-in prompt helper | ❌ | ❌ | ❌ |
| **Hand-drawn Rough.js diagrams** | ✅ Native | ❌ | ⚠️ Plugins | ❌ |
| **Multi-slide LinkedIn PDF / ZIP** | ✅ 1-click | ❌ | ✅ (paid limits) | ❌ |
| **Stateless `#share=` URL** | ✅ Zero server | ❌ | ❌ Account required | ✅ |
| **Open source & self-hostable** | ✅ MIT | ❌ | ❌ | ✅ |
| **Price / Quotas** | **Free forever** | Credits / Paid | Freemium | Free |

---

## Key Features

- **🎨 Dual Engine**: Live HTML/CSS with Tailwind-compatible utilities (UnoCSS Wind4) or sandboxed 2D Canvas JavaScript.
- **🤖 Built-in AI Prompt Generator**: Generates canvas-aware, safe-zone-checked prompts tailored to LinkedIn, X, Instagram, YouTube, OG Cards, and Dev.to covers.
- **✏️ Hand-Drawn Whiteboard Art (Rough.js)**: Declarative `<svg data-rough-rect="...">` attributes or inline scripts with open-source fonts like Comic Neue, Caveat, and Patrick Hand.
- **📄 Multi-Slide Carousel Generator**: Up to 6 slides with instant **Export PDF** and **Export ZIP**.
- **🧮 Deterministic Layout & Color Engines**: Rule-based WCAG 2.1 contrast math, procedural palette generation, balanced line wrapping, and typographic scaling (`src/utils/colorEngine.ts`, `src/utils/layoutEngine.ts`).
- **⚡ Instant 1x / 2x / 4x Retina PNG Export**: High-DPI rasterization powered by `html-to-image` and clipboard copy.
- **🔍 Real-Time Syntax Linter**: Tag-balance validator and JavaScript syntax checker inside CodeMirror 6.
- **🌗 Responsive Dark & Light Studio**: Resizable code inspector with corner grab handles, width presets, and mobile support.

---

## BYO-AI Workflow (30 Seconds)

1. Click **AI Prompt** in the studio toolbar and pick your platform aspect ratio & theme.
2. Paste the generated prompt into **ChatGPT, Claude, Gemini, or Cursor**.
3. Paste the returned HTML/Tailwind snippet into Yuwbrndr, fine-tune anything live, and export at **2x or 4x**.

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js**: v20 or newer (CI runs Node 24)
- **npm**: v9 or newer

```bash
# Clone the repository
git clone https://github.com/TechAaroorian/yuwbrndr.git
cd yuwbrndr

# Install dependencies
npm install

# Start local dev server
npm run dev
```

Open `http://localhost:5173/` in your browser.

---

## Testing & Quality Assurance

```bash
# Run Vitest unit tests (51 tests across 8 files)
npm test

# Run deterministic engine demo
npm run demo:engines

# Run code linter (Oxlint)
npm run lint

# Build production bundle
npm run build
```

---

## Security & Privacy First

- **Isolated Sandbox**: Previews run inside a hardened iframe sandbox with CSP and neutralized parent/storage/network APIs.
- **Local-Only Execution**: Your code, images, and exports stay 100% in browser memory—nothing is uploaded to an external server.
- **Zero Cookies**: Uses [GoatCounter](https://www.goatcounter.com/) strictly for aggregate, anonymous page visit counts.

---

## Contributing

Contributions of all sizes are welcome—especially **new templates/presets** in [`src/utils/codePresets.ts`](src/utils/codePresets.ts), open-source fonts, stickers, and UI/engine improvements!

```bash
git checkout -b feat/your-feature-name
npm run lint && npm test && npm run build
git commit -m "feat(templates): add system architecture visual preset"
git push origin feat/your-feature-name
```

Read the full [**Contributing Guidelines (CONTRIBUTING.md)**](CONTRIBUTING.md) before opening a PR.

---

## Support the Project

If Yuwbrndr saves you time making developer visuals, consider giving it a **⭐ star** on GitHub—it helps more developers discover the project!

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

Built with ❤️ by [**Janarthanan Soundararajan (@TechAaroorian)**](https://github.com/TechAaroorian).
