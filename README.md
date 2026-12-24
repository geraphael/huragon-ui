# Huragon/ui — Modern CSS Design Studio

> **One suite to build them all.** An all-in-one CSS design system and visual generator suite inspired by shadcn/ui and modern developer tools. Built with vanilla web standards and zero framework dependencies.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20(Pure%20Vanilla)-success.svg)]()
[![PWA Ready](https://img.shields.io/badge/PWA-Offline%20Ready-purple.svg)]()

---

## 🚀 Quick Access

* **Live Web App**: [https://ui-design.huragon.com/](https://ui-design.huragon.com/)
* **GitHub Repository**: [https://github.com/geraphael/huragon-ui](https://github.com/geraphael/huragon-ui)

> **No installation required.** Open the link above in any modern desktop or mobile browser to launch the studio immediately.

---

## 📖 How to Use Huragon/ui

Huragon/ui is built for maximum developer speed, visual precision, and zero friction. Follow these steps to generate and export production-ready UI tokens and components:

### 1. Discover & Select a Generator
* **Sidebar Navigation**: Browse through **55 specialized generators** organized into 6 categories in the collapsible sidebar.
* **Command Palette (`⌘K` / `Ctrl+K`)**: Press `Ctrl+K` (or `⌘K` on Mac) anywhere in the app to open the quick launcher. Type any keyword (e.g. `mesh`, `glass`, `shadow`, `grid`, `navbar`) to jump directly to that tool.
* **Pinned Tools & Favorites**: Click the star icon next to any generator name to pin it to the top of your sidebar for one-click access.

### 2. Customize Visual Controls in Real Time
* Adjust sliders, color pickers, cubic-bezier handles, gradient stop managers, and coordinate drag-nodes.
* All changes update the canvas immediately with sub-millisecond response time.
* Click the **Randomize / Shuffle** button to generate fresh, harmonious color and geometry presets instantly.

### 3. Test Across Viewports & Surfaces
* **Device Viewport Switcher**: Toggle preview dimensions at the top bar:
  * **Full**: Unconstrained full-width canvas
  * **Laptop**: 980px viewport
  * **Tablet**: 768px viewport
  * **Mobile**: 375px viewport
* **Theme Modes**: Switch between **Dark** and **Light** surfaces using the theme toggle to verify contrast, opacity, and specular reflection states.
* **Interactive Canvas**: Hover, click, and interact with the specimen directly in the viewport (including 3D tilt and card elevation physics).

### 4. Inspect & Export Code
* Switch between four production-ready export formats:
  * **CSS**: Clean custom properties (`--tokens`) and standard stylesheets.
  * **Tailwind / HTML**: Utility classes ready to paste into React, Next.js, Vue, or static markup.
  * **React / JSX**: Self-contained component templates with inline styles and props.
  * **Tokens (JSON)**: W3C Design Token format for Figma, Style Dictionary, and design system pipelines.
* Click **Copy** to grab code directly to your clipboard, or click **Download** to save `.css`, `.jsx`, `.html`, or `.json` files.
* Click the **Full-Bleed Code View** icon (`</>` in the top toolbar) to switch from canvas mode to a focused, distraction-free code workspace.

### 5. Save a Design Project
* Open **Design Projects** to create named design systems with reusable color, font, spacing, and radius tokens. Apply one to use it in Button Studio, Card Designer, and App Canvas.
* Projects are saved locally in your browser. Import or download a project JSON file to move it between browsers.
* Switch to the CSS or Tokens code tab to copy or download the project's design tokens.

### 6. Share Your Design
* Click the **Share** button in the top toolbar to copy a link to the current generator. The link opens that tool, but does not restore its individual settings.

### 7. Install as an Offline Progressive Web App (PWA)
* Huragon/ui includes a native Web App Manifest and Service Worker.
* Click the **Install** button in your browser address bar or desktop app prompt to install Huragon/ui as a standalone desktop or mobile application that works 100% offline.

---

## ⚡ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+K` / `⌘K` | Open Command Palette / Quick Search |
| `Esc` | Close Command Palette, Modals, or Drawers |
| `Alt+T` | Toggle Dark / Light Theme |
| `Alt+C` | Copy active code snippet to clipboard |

---

## 🛠️ Suite Architecture (55 Dedicated Generators)

Huragon/ui unifies 55 specialized CSS and design system generators across 6 structured categories:

### 1. Gradients & Backgrounds
* **Mesh Gradient** — Multi-point draggable radial mesh gradient canvas.
* **Linear & Radial Gradient** — Multi-stop linear, radial, and conic gradient designer with angle dial.
* **Animated Gradient** — Continuous keyframe-driven gradient color loops.
* **Aurora Borealis Glow** — Multi-beam atmospheric radial glow with fluid drift physics.

### 2. Effects & Shadows
* **Glassmorphism** — Frosted glass cards with backdrop-filter, saturation boost, and specular borders.
* **Neumorphism (Soft UI)** — Tactile dual-shadow components (flat, convex, concave, pressed).
* **Box Shadow Layers** — Multi-layer optical depth shadow stacking studio.
* **CSS Filters** — Real-time visual filter and backdrop-filter chaining.
* **Text Effects** — Gradient typography, neon glow, and 3D emboss treatments.
* **3D Transform & Tilt** — Perspective camera pitch, yaw, roll, and interactive pointer card tilt.

### 3. Shapes & Dividers
* **SVG Wave Divider** — Parametric multi-layer section transitions with looping animation.
* **SVG Blob Generator** — Organic cubic-bezier SVG fluid blob paths with random seeds.
* **Clip-Path Polygon** — Visual coordinate polygon clipper with geometric presets.
* **Fancy Border Radius** — 8-value organic squircle generator with dual-axis sliders.

### 4. Layout Systems
* **CSS Grid Studio** — Multi-track template builder with visual column and row track spanning.
* **Flexbox Playground** — Interactive flex alignment, direction, wrap, and gap workbench.

### 5. Responsive & Viewports
* **Device Mockups** — Interactive phone, tablet, and laptop hardware chassis simulator.
* **Media Query Builder** — Mobile-first, desktop-first, modern range syntax, and container queries.
* **Fluid Typography clamp()** — Viewport-scaled mathematical font size calculator.

### 6. UI Components
* **Button Studio** — Multi-state button generator with hover, active, focus, and gradient presets.
* **Card Designer** — Content, statistics, and product cards with elevation physics.
* **Navbar Generator** — Responsive navigation bars with frosted glass blur and mobile menus.
* **Input & Form Controls** — Modern text inputs, focus ring halos, and floating label animations.
* **Toggle & Checkbox** — Accessible pure CSS iOS/Material switches and custom checks.
* **CSS Tooltip Builder** — Directional hover tooltips with smooth micro-interactions.
* **Badge & Status Tag** — Status pills, count notification badges, and active dot indicators.
* **Avatar & Avatar Stack** — Overlapping avatar groups with cut-out rings and presence dots.
* **Data Table Styler** — Striped, bordered, and sticky-header data tables with density presets.
* **Section Dividers** — Gradient fade lines, centered badges, and technical dashed separators.

### 7. Animations & Loaders
* **CSS Spinners & Loaders** — Pure CSS single-element spinners, dual rings, and bouncing pulses.
* **Skeleton Loader** — Shimmer wave and gentle pulse placeholder loading states.
* **Hover Effects Library** — Elevation lift, scale zoom, ambient glow, and border stroke micro-interactions.
* **Keyframe Timeline** — Multi-step visual keyframe timeline animation builder.
* **Text Animations** — Typewriter effect, digital glitch, gradient shimmer, and blur-in reveal.

### 8. Patterns & Textures
* **CSS Background Patterns** — Procedural dot matrix, blueprint grid, diagonal stripes, and cross-hatch.
* **SVG Noise & Grain** — Film grain and tactile textures using SVG feTurbulence.
* **Animated Underlines** — Left-to-right expansion, center-outward, and marker sweep link underlines.

### 9. Color & Typography
* **Color Palette Studio** — 11-step Tailwind shade scales (50-950) with OKLCH color space support.
* **WCAG Contrast Checker** — Real-time AA/AAA compliance analyzer with luminance calculation.
* **Design Projects** — Save and export reusable color, typography, spacing, and radius token systems.
* **Type Scale System** — Mathematical musical modular scales (Major Third, Golden Ratio, etc.).

### 10. CSS Utilities
* **Scrollbar Styler** — Cross-browser WebKit and Firefox custom scrollbars.
* **Cubic-Bezier Easing** — Curve editor with interactive comparison race tracks.
* **Transition Builder** — Multi-property coordinated transition timing builder.
* **Color Format Converter** — Instant conversion between HEX, RGB, RGBA, HSL, OKLCH, and CMYK.
* **Spacing System (8pt/4pt)** — Systematic spacing scale generator with rem tokens.
* **Aspect Ratio Calculator** — Standard 16:9, 4:3, 1:1 containers and legacy padding-top calculation.
* **CSS Reset Generator** — Modern modular baseline reset with customizable rules.

---

## 💻 Local Development

Huragon/ui is 100% vanilla and requires no compilers, build pipelines, or package managers:

```bash
# 1. Clone the repository
git clone https://github.com/geraphael/huragon-ui.git
cd huragon-ui

# 2. Start any local HTTP server
# Option A: Python
python -m http.server 3000

# Option B: Node.js (npx)
npx serve .

# Option C: PHP
php -S localhost:3000
```

Open `http://localhost:3000` in any web browser.

---

## 📄 License

MIT License. Free for personal and commercial projects.
