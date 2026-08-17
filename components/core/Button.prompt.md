Button — the only clickable control shape in the system: full pill for CTAs, 8px rect for utility actions, plain text link for inline navigation.

```jsx
<Button variant="primary" href="/contact">AI活用・内製化を相談する</Button>
<Button variant="secondary">事業を見る</Button>
<Button variant="utility-dark">AI 見積</Button>
```

Variants: primary/secondary use Action Blue #0066cc; the "-dark" suffix variants swap to #2997ff for use on dark tiles. utility is the 8px-radius rectangle for compact chrome actions (nav CTA, footer form link). text is a bare underline-free link in accent blue. Never mix pill and rect within the same control group.
