import React from 'react';
import { Button } from '../core/Button.jsx';

export function ProductCard({ name, tagline, description, href, tags = [], features = [] }) {
  return React.createElement('div', {
    style: { background: 'var(--color-parchment)', padding: '48px 40px', display: 'flex', flexDirection: 'column', gap: 16 }
  },
    React.createElement('span', { style: { fontSize: 13, fontWeight: 600, color: 'var(--color-accent)', letterSpacing: 'var(--tracking-eyebrow)' } }, name),
    React.createElement('h3', { style: { fontSize: 32, fontWeight: 600, margin: 0, letterSpacing: 'var(--tracking-headline)', color: 'var(--color-ink)' } }, tagline),
    React.createElement('p', { style: { fontSize: 17, lineHeight: 1.47, margin: 0, color: 'var(--color-ink-secondary)', maxWidth: 520 } }, description),
    tags.length > 0 && React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
      tags.map((t, i) => React.createElement('span', { key: i, style: { fontSize: 13, padding: '6px 12px', borderRadius: 'var(--radius-utility)', background: 'var(--color-white)', color: 'var(--color-ink-secondary)' } }, t))
    ),
    features.length > 0 && React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 } },
      features.map((f, i) => React.createElement('div', { key: i },
        React.createElement('div', { style: { fontSize: 15, fontWeight: 600, color: 'var(--color-ink)' } }, f.title),
        React.createElement('div', { style: { fontSize: 14, color: 'var(--color-ink-secondary)' } }, f.body)
      ))
    ),
    React.createElement(Button, { variant: 'primary', href }, name + ' を見る')
  );
}
