import React from 'react';
import { Eyebrow } from '../core/Eyebrow.jsx';
import { Button } from '../core/Button.jsx';

export function ServiceTile({ index, eyebrow, title, description, facts = [], ctaPrimary, ctaSecondary, tone = 'light' }) {
  const dark = tone === 'dark';
  return React.createElement('div', {
    style: {
      background: dark ? 'var(--color-dark-1)' : 'var(--color-white)',
      color: dark ? 'var(--color-text-on-dark)' : 'var(--color-ink)',
      padding: '56px 40px', display: 'flex', flexDirection: 'column', gap: 18,
    }
  },
    React.createElement('span', { style: { fontSize: 13, color: dark ? 'var(--color-text-on-dark-tertiary)' : 'var(--color-ink-tertiary)' } }, index),
    React.createElement(Eyebrow, { tone: dark ? 'dark' : 'light' }, eyebrow),
    React.createElement('h3', { style: { fontSize: 28, fontWeight: 600, letterSpacing: 'var(--tracking-headline)', margin: 0, lineHeight: 1.15 } }, title),
    React.createElement('p', { style: { fontSize: 17, lineHeight: 1.47, letterSpacing: 'var(--tracking-body)', margin: 0, color: dark ? 'var(--color-text-on-dark-secondary)' : 'var(--color-ink-secondary)', maxWidth: 480 } }, description),
    facts.length > 0 && React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 } },
      facts.map((f, i) => React.createElement('div', { key: i, style: { fontSize: 14, color: dark ? 'var(--color-text-on-dark-secondary)' : 'var(--color-ink-secondary)' } },
        React.createElement('strong', { style: { fontWeight: 600, color: dark ? 'var(--color-text-on-dark)' : 'var(--color-ink)' } }, f.label + ' '), f.value))
    ),
    React.createElement('div', { style: { display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' } },
      ctaPrimary && React.createElement(Button, { variant: dark ? 'primary-dark' : 'primary', href: ctaPrimary.href }, ctaPrimary.label),
      ctaSecondary && React.createElement(Button, { variant: 'text' }, ctaSecondary.label)
    )
  );
}
