# kamakura.ai Design System

## Company & context

kamakura.ai is an AI-native lab offering AI駆動開発 (AI-driven development) for internalizing custom business systems, AI業務記憶マネジメント (long-term working memory for AI agents), a monthly AI companion-support retainer, and two first-party products: **GoOCR** (document/image/PDF-to-text) and **Kokai Data** (an AI-citable public-data platform).

This project rebuilds the content structure of **nihonbashi.ai** (https://nihonbashi.ai/) under the kamakura.ai brand, in the visual language of **apple.com**: quiet, restrained, whitespace- and typography-led, single accent color, no gradients, no decorative imagery.

Per the brand's own origin story, the "Why nihonbashi" narrative (which traces the name to Nihonbashi, Tokyo) could not carry over — it has been rewritten from scratch as "Why kamakura" (see `ui_kits/marketing-site/index.html`), tying the brand name to Kamakura's history of preserving old wisdom while continually renewing how people work.

## Sources

- Content structure and copy base: https://nihonbashi.ai/ (fetched live; brand name and place-origin story swapped for kamakura.ai / Kamakura — all other copy kept close to source)
- Attached GitHub repo: `hurricanemino730-crypto/claude_design_one` — **this repository is empty** (no commits), so no design tokens, components, or assets could be sourced from it. Everything visual below was built from the written brief (colors, type, layout rules) rather than copied from code. If a populated design-system repo exists, reattach it and this project should be rebuilt from the real source per the workflow's guidance to prefer code over invented values.
- No Figma file or logo asset was provided for kamakura.ai — see Iconography below.

## Components

- `components/core/Button.jsx` — pill CTA / utility rect / text link
- `components/core/Eyebrow.jsx` — small tracked section label
- `components/navigation/NavBar.jsx` — sticky translucent-black nav
- `components/navigation/LanguageToggle.jsx` — JA/EN pill switch
- `components/cards/ServiceTile.jsx` — alternating light/dark service tile
- `components/cards/ProductCard.jsx` — parchment product showcase
- `components/layout/Footer.jsx` — dark global footer

### Intentional additions
No component inventory was supplied by a codebase or Figma file, so this is a from-scratch set sized to exactly what the one marketing site in the brief needs — nothing more (no Toast, Tabs, Dialog, etc., since the site doesn't use them).

## UI kits

- `ui_kits/marketing-site/index.html` — full one-page recreation of the kamakura.ai marketing site: nav, hero, 4-tile services grid, 2 product showcases, dark mission statement, "Why kamakura" story, contact, tech-stack strip, footer. JA/EN toggle is interactive (swaps the toggle label only — full i18n copy was out of scope).

## Foundations (`guidelines/`, `tokens/`)

See CONTENT FUNDAMENTALS and VISUAL FOUNDATIONS below; specimen cards live in `guidelines/` and are grouped as Colors, Type, Spacing, Brand in the Design System tab.

## Content fundamentals

- **Voice**: matter-of-fact, plain-spoken business Japanese. No hype adjectives, no exclamation points, no emoji. Sentences state what the service does and for whom, then what it costs or how engagement works (e.g. 料金/対象/進め方 as recurring three-line fact patterns under each service).
- **Person**: addresses the reader indirectly through 御社 ("your company") rather than a direct "you" — polite-distance business register (です/ます), not casual.
- **Structure**: every service block follows the same shape — eyebrow (what it is) → one-line headline (the outcome) → one paragraph (how) → 2–3 label:value facts → two CTAs (a concrete quantified action + a "learn more" link).
- **Numbers used sparingly and concretely**: 月額10万円〜, 5〜8分, not vague superlatives.
- **No emoji anywhere.** No rhetorical questions. No "imagine if…" framing.
- **CTAs are verbs + object**: 「AI活用・内製化を相談する」「システム内製化を概算する」— always a specific next action, never a bare "Contact us."

## Visual foundations

- **Color**: one accent, Action Blue `#0066cc` on light surfaces, brightened to `#2997ff` on dark surfaces so it holds contrast against near-black. No second brand hue anywhere. Backgrounds: white `#ffffff` and parchment `#f5f5f7` (light mode); a 3-step dark ramp `#272729 / #2a2a2c / #252527` for dark tiles — never pure black except the translucent nav bar.
- **Type**: Inter throughout (substitute for SF Pro Display — see note below), weights limited to 300/400/600 (500 never used). Headlines carry negative tracking that tightens as size increases (−0.015em at display size); body text is 17px/400 at 1.47 line-height with slightly negative tracking; the smallest caption sizes get *positive* tracking (Apple's own convention for tiny type).
- **Layout**: full-bleed sections stacked directly on top of each other; the background-color change between one section and the next *is* the divider — no rules, no shadows, no rounded section corners. Section rhythm is generous (140px vertical padding). Two container widths in practice: ~980px for prose/headlines, full-bleed for tile grids.
- **Shape language**: exactly two corner treatments — full pill (`980px` radius) for every primary/secondary CTA, and `8px` rounded rectangles for compact utility controls (nav CTA, tags). Everything else (sections, cards, tiles) is square — 0 radius, no border, no shadow.
- **Depth**: no shadows except a reserved token (`--shadow-product`) for the rare case of a product screenshot sitting on a flat surface — not used anywhere in this system since no product screenshots were supplied.
- **Imagery**: none. Apple-style "quiet luxury" here is expressed entirely through whitespace, type scale, and the light/dark tile rhythm — no photography, no illustration, no gradients, no textures.
- **Motion**: opacity-only transitions (hover states dim to ~70% opacity or shift to the hover color token), 150–300ms, `cubic-bezier(.4,0,.2,1)`. No bounce, no scale-on-press, no parallax.
- **Hover / press states**: links and secondary buttons shift color (accent → accent-hover); primary buttons darken slightly; no lightening, no scale transforms.
- **Transparency & blur**: used in exactly one place — the sticky nav bar (`rgba(0,0,0,0.82)` + backdrop-blur), so content can scroll underneath it.

### Font substitution — please read
The brief specifies "SF Pro Display相当" with the note that Inter is an acceptable web substitute, which is what's implemented (`tokens/fonts.css`, loaded from Google Fonts). If real SF Pro / San Francisco font files are licensed for this project, share them and this system will be updated to self-host the real family and its `@font-face` rules.

## Iconography

**No icon set or logo file was supplied for kamakura.ai.** Per policy, no logo was drawn or approximated — the brand renders as set type ("kamakura.ai" in Inter Semibold) everywhere a mark would normally go; see `guidelines/brand-wordmark.html`. The source site (nihonbashi.ai) uses no icon font either — its only iconography is a JA/EN text toggle and a short row of third-party tech-stack logos (Claude, Lovable, Google Cloud, etc.), which are that company's own trademarks and were not copied in. If kamakura.ai has a logo, wordmark file, or preferred icon set, attach it and this system will incorporate it directly instead of the plain-type placeholder.

## Index

- `styles.css` — root entry, imports everything under `tokens/`
- `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css`, `tokens/fonts.css` — design tokens
- `guidelines/` — 14 foundation specimen cards (Colors, Type, Spacing, Brand)
- `components/core/` — Button, Eyebrow
- `components/navigation/` — NavBar, LanguageToggle
- `components/cards/` — ServiceTile, ProductCard
- `components/layout/` — Footer
- `ui_kits/marketing-site/` — full-page site recreation
- `thumbnail.html` — project tile
- `SKILL.md` — portable Claude Code skill version of this system
- `github.md` — source-repo sync record

## Caveats & ask

1. **`claude_design_one` is an empty repository** — nothing could be sourced from it. If there's a different repo with the real kamakura.ai codebase or design tokens, please attach it; this system should be rebuilt from that source rather than the brief alone.
2. **No logo or icon assets exist for kamakura.ai** in this project — the wordmark is plain type. Send a logo/wordmark file if one exists.
3. **Font is a substitute** (Inter for SF Pro Display) — send real font files if you have a license, and note if kokai.ai colors here should stay pinned to Action Blue.
4. The "Why kamakura" story is new copy I wrote to replace the Nihonbashi-specific origin story — flag if you'd like a different angle (temples, samurai-era commerce, the sea, etc.) or already have brand-approved copy for this section.

I'd like your steer on these four points to get this system to production-ready.
