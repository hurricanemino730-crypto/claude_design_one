---
name: kamakura-ai-design
description: Use this skill to generate well-branded interfaces and assets for kamakura.ai, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key facts to keep in mind:
- Single accent color: Action Blue #0066cc (light surfaces) / #2997ff (dark surfaces). No second brand hue.
- Surfaces: white #ffffff, parchment #f5f5f7, and a 3-step dark ramp #272729/#2a2a2c/#252527.
- Type: Inter (substitute for SF Pro Display), weights 300/400/600 only, negative tracking at display sizes.
- Shape: full pill radius for primary/secondary CTAs, 8px rect for utility controls, 0 radius everywhere else (no shadows, no borders on sections).
- No photography, no gradients, no icon set — the brand currently has no supplied logo, so render "kamakura.ai" as set type.
