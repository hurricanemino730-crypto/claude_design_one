NavBar — the sticky top bar used on every page: wordmark, language toggle, section links, contact CTA.

```jsx
<NavBar lang="JA" links={[{label:'事業'},{label:'内製化支援'},{label:'プロダクト'},{label:'ブログ'}]} />
```

Always black at ~82% opacity with backdrop blur, regardless of the section behind it. Never light-mode.
