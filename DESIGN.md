# Design System: Gimpex Overseas Pvt. Ltd.

> **Source of Truth** for Gimpex Overseas Pvt. Ltd. (`gimpexoverseas.com`) — Kolkata-based tea processing machinery manufacturer, ISO 9001 Quality System certified, Government of India Star Export House (est. 1995).

---

## 1. Visual Theme & Atmosphere

- **Editorial Industrial Mood:** Confident, engineering-led Indian manufacturing aesthetic: an industrial annual monograph combined with technical specification sheets. Crisp blueprint-chalk studio surfaces anchored by deep Logo Cobalt headers, footers, and hero panels, with Royal Cobalt accents on light cards and satin champagne gold highlights on dark surfaces and CTAs.
- **Density, Variance & Motion Calibration:**
  - **Density (5 / 10 — Balanced Engineering Catalogue):** Generous whitespace (`clamp(48px, 6vw, 80px)` section pacing), structured tables/grids, unobstructed product & archive photography.
  - **Variance (6 / 10 — Structured Asymmetry):** Left-anchored editorial hero typography with open visual subjects on the right; split-grid technical specs; multi-column borderless gallery masonry.
  - **Motion (5 / 10 — Measured Mechanical Physics):** Smooth exponential/quintic deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`) and crisp `translateY(-1px)` hover tactile responses with full `prefers-reduced-motion` support.

---

## 2. Color Palette & Semantic Roles

The design system encodes **three documented brand palettes** rooted in Gimpex's official logo mark (`cobalt-indigo gear` + `botanical pine wordmark`) and tea-machinery export sector. All surfaces, overlays, shadows, SVG maps, blueprint strokes, and interactive states inherit dynamically from these semantic CSS tokens with `>= 5.4:1` WCAG AA text contrast across every pair.

**Current Production Theme (`indigo` — Locked Default, Theme Switcher Disabled):**

### Palette 1 (`indigo` — Active Default): Logo Cobalt & Satin Gold
- **Origin & Rationale:** Sampled directly from the royal cobalt gear icon in `gimpex-overseas-logo-dark.png`. Royal Cobalt (`#29339B`) unifies all light-surface highlights (emphasized headings, product card stage labels, timeline spine/nodes, schematic callouts, and focus accents) with deep midnight cobalt dark sections (`#151B4C`), while Satin Gold (`#EBB042` / `#F7CB68`) punctuates primary CTAs, hero emphasis, and footer icons.
- **Core Tokens:**
  - Studio Surface `--bg`: `#F6F8FC` (Blueprint Chalk) | `--bg-2`: `#ECEFF8` | `--white`: `#FFFFFF`
  - Text Ink `--ink`: `#0E1330` (`17.11:1` on `--bg`) | `--grey`: `#495375` (`7.11:1` on `--bg`)
  - Royal Cobalt Accent `--accent-text`: `#29339B` (`9.68:1` on `--bg`, `10.29:1` on `--white` AAA)
  - Dark Cobalt Frame `--green`: `#151B4C` | `--green-2`: `#222B78` | `--muted-dark`: `#8D97BA` (`5.62:1` on `--green`)
  - Interactive Highlight `--lime`: `#EBB042` (`9.37:1` with `--ink` CTA) | Dark Surface Highlight `--lime-bright`: `#F7CB68` (`10.59:1` on `--green`)
  - Borders `--line`: `#D9E0EE` | `--line-hover`: `#B0BAD6`

### Palette 2 (`blue` — Alternate): Obsidian Steel & Burnished Gold
- **Origin & Rationale:** Classic industrial steel-navy machinery aesthetic paired with Star Export House gold awards.
- **Core Tokens:** `--bg: #F6F7F8`, `--bg-2: #ECEFF3`, `--ink: #0C121C`, `--green: #0E1726`, `--green-2: #17243A`, `--lime: #ECA838`, `--lime-bright: #F4BA54`, `--accent-text: #925607`, `--grey: #4E5B6E`, `--muted-dark: #7C90A6`, `--line: #DCE1E8`.

### Palette 3 (`estate` — Alternate): Assam Botanical Pine & Harvest Brass
- **Origin & Rationale:** Derived from the dark botanical pine lettering of the Gimpex wordmark and Assam estate tea shoots paired with heritage brass.
- **Core Tokens:** `--bg: #F4F7F5`, `--bg-2: #E7EEEC`, `--ink: #0B1B15`, `--green: #0F261D`, `--green-2: #193B2E`, `--lime: #E6AE3C`, `--lime-bright: #F4C964`, `--accent-text: #7A5205`, `--grey: #465952`, `--muted-dark: #859E94`, `--line: #D6E1DD`.

### Surface & Ink Tokens (`:root` / `[data-theme="indigo"]` Retained Default)
| Token | Visual Name | Hex / Value | Functional Role |
| :--- | :--- | :--- | :--- |
| `--bg` | Blueprint Chalk | `#F6F8FC` | Primary page canvas background |
| `--bg-2` | Cool Cobalt Slate | `#ECEFF8` | Secondary section wash, recessed card frames, placeholder plates |
| `--white` | Pure Paper | `#FFFFFF` | Primary card, specification sheet, statbar, and modal surfaces |
| `--ink` | Deep Cobalt Ink | `#0E1330` | Primary headings, body copy, dark accent button text (`#000000` is banned in UI; `17.11:1` on `--bg`) |
| `--grey` | Cobalt Slate Muted | `#495375` | Secondary body copy, descriptions, table labels, input placeholders (`7.11:1` AA/AAA on `--bg`) |
| `--muted-dark` | Cool Cobalt Footer Text | `#8D97BA` | Muted secondary copy strictly on `--green` dark surfaces (`5.62:1` AA on `--green`; never use on light inputs) |
| `--line` | Hairline Slate | `#D9E0EE` | Structural 1px borders, table dividers, card outlines |
| `--line-hover` | Cobalt Border Focus | `#B0BAD6` | Hover border emphasis on interactive cards, tabs, and inputs |
| `--line-w` | Translucent White Hairline | `rgba(255, 255, 255, 0.15)` | Borders and dividers on dark cobalt backgrounds |

### Brand Dark Surfaces, Accents & Optical Overlays (`[data-theme="indigo"]`)
| Token | Visual Name | Hex / Value | Functional Role |
| :--- | :--- | :--- | :--- |
| `--green` | Deep Logo Cobalt | `#151B4C` | Dark structural blocks, active tabs, footer container, hero fallback ground |
| `--green-2` | Midnight Royal Cobalt | `#222B78` | Secondary dark surface hover (`btn-ink:hover`), elevated dark panels |
| `--accent-text` | Royal Gear Cobalt | `#29339B` | Light-surface section `em` emphasis, `.eyebrow` kickers, stage labels, milestone spine/nodes, schematic callouts (`9.68:1` on `--bg`, `10.29:1` on `--white` AAA) |
| `--lime` | Satin Champagne Gold | `#EBB042` | Primary action buttons (`btn-lime`), selection highlight, route hub nodes (`9.37:1` contrast with `--ink`) |
| `--lime-bright` | Luminous Satin Gold | `#F7CB68` | Emphasized `<em>` words on dark heroes, footer column headings & icons, highlighted Bento metrics (`10.59:1` on `--green`) |
| `--cobalt-rgb` / `--dark-rgb` / `--ink-rgb` / `--accent-rgb` | Dynamic Channel Tokens | `41,51,155` / `14,18,52` / `21,27,76` / `235,176,66` | Feeds feathered radial spotlights, shadows, `.hd` top veil, lightbox backdrop, and SVG glows uniformly |
| `--hero-overlay-*` / `--pbanner-grad-*` | Feathered Cobalt Vignette | Multi-stop `rgba(12–21, ... 0.04–0.80)` | Gradual full-frame 5-stop scrim with `blur(7px)` mask dissolving smoothly to `86–88%` without sharp bands |

### Banned Color Patterns
- **No AI Neon Purple/Cyan Gradients:** No luminous purple (`#8B5CF6`) or electric neon shadows/glows.
- **No Pure Black (`#000000`):** Always use Deep Cobalt Ink (`#0E1330`) or Deep Logo Cobalt (`#151B4C`).
- **No Rust-Brown or Legacy Forest Drift on Light Cards:** Never place low-contrast brownish amber (`#9A3C07`) or legacy forest green (`#0E211A`, `rgba(12, 31, 22, ...)`) on `#FFFFFF` / `#F6F8FC` surfaces. Use Royal Cobalt (`#29339B`).

---

## 3. Typography Pairing & Scale Architecture

Loaded via `next/font/google` in [src/app/layout.tsx](file:///c:/Projects/Gimpex%20V2/src/app/layout.tsx) with CSS variables injected on `<html>`:

1. **Display & Headings — `Sora` (`--font-sora`)**
   - Weights: `400`, `500`, `600`, `700` (default heading weight `600`).
   - Line-height: tight editorial compression (`1.06` base; `1.12` on hero `h1`, `1.24` on `h3`).
   - Letter-spacing: `-0.035em` on `h1`–`h2`, `-0.025em` on `h3`, `-0.02em` on `h4`.
   - Wrapping: `text-wrap: balance; overflow-wrap: anywhere;`.
   - Fluid Type Scale:
     - Standard Hero / Banner `h1`: `clamp(28px, 3.2vw, 42px)`
     - Base Display `h1`: `clamp(33px, 4.4vw, 56px)`
     - Section `h2`: `clamp(28px, 3.5vw, 46px)`
     - Card `h3`: `clamp(18px, 1.6vw, 21px)`
     - Subhead `h4`: `16px`
2. **Body & UI Copy — `DM Sans` (`--font-dm-sans`)**
   - Weights: `400`, `500`, `700` (body default `400`, labels/tabs/buttons `500`–`600`).
   - Base size: `15.5px` (`line-height: 1.62`), `.lede`: `clamp(14.5px, 1.15vw, 16px)` (hero) / `clamp(15.5px, 1.35vw, 17.5px)` (sections, max-width `56ch`–`78ch`), `.small`: `13.5px`.
   - Wrapping: `text-wrap: pretty;`.
3. **Technical Labels & Telemetry — `JetBrains Mono` (`--font-jetbrains-mono`)**
   - Weights: `400`, `500` (`600` in counters/years where weight supports legibility).
   - Used strictly for `.eyebrow` (`11px`, `letter-spacing: 0.14em`, uppercase), footer column titles, inner product-detail `.crumb` navigation, timeline years (with `font-variant-numeric: tabular-nums`), counters, and machine specification codes.
4. **Banned Typography:**
   - **Never use `Inter`, `Roboto`, or generic system fonts as display faces.**
   - **Never use generic serif fonts** (`Georgia`, `Times New Roman`, `Garamond`).
   - **Never use gradient clipping (`background-clip: text`) on headlines.** All display headings enforce a binary **Light vs Dark Surface Pairing Rule**:
     - **Light surfaces (`#F6F8FC` / `#FFFFFF`):** `.eyebrow` kickers and non-italic `<em>` words use `--accent-text` (`#29339B` Royal Gear Cobalt); primary `h2`/`h3`/`h4` copy uses `--ink` (`#0E1330`). Never style `<em>` with muted grey (`--grey`).
     - **Dark surfaces (`.hero`, `.pbanner`, `.panel.dark`, `.bcell.card.lime`, footer):** `.eyebrow` kickers use translucent white (`rgba(255, 255, 255, 0.78)`); primary `h1`/`h2`/`h3` copy uses `#FFFFFF`; non-italic `<em>` words use `--lime-bright` (`#F7CB68` Satin Gold). Never mute dark-surface `<em>` to faded white.

---

## 4. Layout, Spacing, Radii & Navigation Rules

- **Container & Gutter:** `--max: 1280px` centered width; responsive horizontal gutter `--gut: clamp(18px, 3.4vw, 40px)` paired with `env(safe-area-inset-left/right)` clearance.
- **Border Radii System (Crisp Industrial Precision):**
  - `--r-s: 4px` (tags, code chips, focus outlines)
  - `--r-m: 6px` (buttons, category tabs, standard masonry frames, timeline cards)
  - `--r-l: 10px` (product cards, lightboxes, Bento panels)
  - `--r-x: 14px` (CTA banners, large showcase panels)
  - Hero & interior page banner bottom sweep: `0 0 clamp(18px, 2.2vw, 28px) clamp(18px, 2.2vw, 28px)`.
  - **Pill shapes (`border-radius: 999px` / `rounded-full`) on buttons, tabs, or tags are BANNED.**
- **Integrated Hero Architecture (Home & Interior Pages):**
  - Every top-level hero (`.hero-card` on `/` and `.pbanner-card` on `/about`, `/products`, `/clients`, `/gallery`, `/contact`) must share **matched vertical sizing**: `min-height: clamp(480px, 56vh, 540px)` on desktop (`>= 640px`) and `clamp(410px, 52vh, 500px)` on mobile (`< 640px`), with `padding-top: 68px` (plus safe-area inset on mobile) so text never collides with the fixed transparent navbar.
  - **Text Alignment:** Left-aligned narrative block (2-line display `h1` with `--lime-bright` emphasis on line 2, 2-line lede copy) leaving the right ~45–55% open for photography. Centered hero blocks and `HOME / PAGE` breadcrumbs on top-level heroes are banned.
- **Header & Navigation:**
  - Fixed transparent top bar over hero pages transitioning seamlessly into crisp white solid surface (`scrolled` / `solid` routes) with dark logo swap (`gimpex-overseas-logo-dark.png` vs `gimpex-overseas-logo-white.png`).
  - Active nav indicator uses clean underline accent rather than heavy grey pill boxes.

---

## 5. Component Standards

- **Buttons (`.btn`):**
  - Inline-flex centered, `12px 20px` padding, `var(--r-m)` (`6px`) radius, `DM Sans` `14px` `font-weight: 500` (`600` for `.btn-lime`).
  - Variants: `.btn-lime` (`--lime` / `--ink`), `.btn-ink` (`--ink` / `#fff`), `.btn-white` (`--white` / `--ink`), `.btn-ghost` (white translucent hairline on dark heroes), `.btn-line` (`1px solid var(--line)`).
  - Tactile active press `scale(0.985)`, hover lift `-1px` with directional arrow translation `3px`. Zero neon outer glow.
- **Filter Tabs (`.tabs` / `.tab`):**
  - Sharp rectangular tabs (`var(--r-m)` `6px` radius), `1px solid var(--line)` inactive, `--green` (`#151B4C`) active state with white label. Single-row horizontal touch-scroll cleanly enabled below `640px` without scrollbars.
- **Footer & Map Embed (`.ft`, `.mapcard`):**
  - Dark Cobalt (`#151B4C`) footer surface with white logo plate, `--lime-bright` (`#F7CB68`) section headers and icons, and `>= 0.72` alpha secondary copy (`CIN` omitted from bottom bar).
  - Embedded OpenStreetMap uses a scroll-safe click-to-zoom shield (`.mapcard-shield`) defaulting to `pointer-events: none` until clicked/activated, re-locking on `mouseLeave`, `Escape`, or `Done`.
- **Product Cards & Specification Views:**
  - Structured white (`#FFFFFF`) card with `1px solid var(--line)`, recessed `var(--bg-2)` top media frame, and crisp spec/action footer below.
  - Avoid decorating cards with `border-left` colored accent stripes.
- **Gallery Archive & Lightbox (`.gal`, `.gitem`, `.glbox`):**
  - **Images-only grid by default:** Borderless multi-column masonry (`1` col mobile `< 580px`, `2` cols `>= 580px`, `3` cols `>= 960px`, `20px` column/vertical gap). Zero outer grey box padding, zero floating pill captions, zero default card titles underneath tiles.
  - Every photo/certificate/letter/trophy displays at its **exact intrinsic aspect ratio** (`width: 100%; height: auto; object-fit: contain`) without distortion or cropped seals/heads.
  - Full category tag, year, location, caption, and description appear inside the interactive full-screen Lightbox dialog (`.glbox`) only upon click, supporting `Esc` and `ArrowLeft`/`ArrowRight` navigation.
- **Forms (`.fld`, `ContactForm`):**
  - Explicit label positioned above inputs; minimum `16px` input font size below `767px` to prevent iOS Safari auto-zoom; clean dark ink / amber validation feedback.

---

## 6. Photography, Imagery & Domain Standards

- **Indian Industrial Authenticity:** All banner and editorial photography must reflect authentic Indian tea processing (Assam/Darjeeling estates, modern SS-304 CTC/Orthodox/Green tea facilities, Kolkata engineering & archival craftsmanship)—never generic Western stock scenery, fake plastic CGI renders, or casual tourist imagery.
- **No Unobstructed Overlay Pills:** Never stamp `"Illustrative image"` pills or arbitrary marketing badges onto editorial photos or gallery thumbnails.
- **Technical Asset Hygiene:**
  - Hero banners rendered at high-DPI `2400×1350` progressive JPEG with dark tonal left zones and explicit `object-position` focal framing matching `.pbanner-card` aspect bounds.
  - Scanned archival certificates, client appreciation letters, and trophies oriented cleanly upright, trimmed of scanner strips, aspect-preserved, and named with descriptive hyphenated SEO slugs.

---

## 7. Accessibility, Motion & Copywriting Rules

- **WCAG 2.2 AA Contrast:** All text-on-background combinations must meet `>= 4.5:1` for normal copy and `>= 3:1` for large display headings.
- **Coarse Touch Targets (`@media (pointer: coarse)`):** All buttons, nav links, tabs, lightbox navigation controls, and menu triggers must measure `>= 44px × 44px`.
- **Keyboard Navigation:** Visible `2px` focus rings (`:focus-visible`) on all interactive buttons/links; keyboard-trapped modal support where dialogs open.
- **Motion Discipline:** Hardware-accelerated `transform` & `opacity` transitions only. Full `@media (prefers-reduced-motion: reduce)` and `@media (hover: none)` rules disabling Ken Burns scaling, parallax shifts, and hover transforms.
- **Editorial Copy & Content Rules:**
  - **Strict Em-Dash Ban:** Never use typographic em dashes (`—`, `\u2014`) anywhere in copy, labels, captions, or alt text. Use colons, commas, or periods.
  - **Concrete Facts Only:** Prefer verifiable milestones, company metrics (`50+ projects`, `150+ tea companies`, `66 major clients`, `20 countries`, `17 machines`, `est. 1995 Kolkata`), and plain engineering prose over SaaS fluff (*"elevate"*, *"seamless"*, *"next-gen"*).
