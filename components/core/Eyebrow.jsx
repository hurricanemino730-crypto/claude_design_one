import React from 'react';

export function Eyebrow({ children, tone = 'light', style }) {
  const color = tone === 'dark' ? 'var(--color-text-on-dark-secondary)' : 'var(--color-ink-secondary)';
  return React.createElement('span', {
    style: {
      display: 'block', fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600,
      letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'none', color, ...style,
    }
  }, children);
}
