import React from 'react';

export function Footer({ sitemap = [], sites = [], wordmark = 'kamakura.ai', tagline = 'Knowledge for Working AI', contactHref = '#contact', year = new Date().getFullYear() }) {
  const col = { display: 'flex', flexDirection: 'column', gap: 10 };
  const label = { fontSize: 13, fontWeight: 600, color: 'var(--color-text-on-dark)', marginBottom: 4 };
  const link = { fontSize: 13, color: 'var(--color-text-on-dark-secondary)', textDecoration: 'none' };
  return React.createElement('footer', {
    style: { background: 'var(--color-dark-1)', color: 'var(--color-text-on-dark)', padding: '64px 40px 32px', display: 'flex', flexDirection: 'column', gap: 48 }
  },
    React.createElement('div', { style: { fontSize: 13, letterSpacing: 'var(--tracking-eyebrow)', color: 'var(--color-text-on-dark-tertiary)' } }, tagline),
    React.createElement('div', { style: { display: 'flex', gap: 64, flexWrap: 'wrap' } },
      React.createElement('div', { style: col },
        React.createElement('span', { style: label }, 'サイトマップ'),
        sitemap.map((s, i) => React.createElement('a', { key: i, href: s.href || '#', style: link }, s.label))
      ),
      React.createElement('div', { style: col },
        React.createElement('span', { style: label }, '運営サイト'),
        sites.map((s, i) => React.createElement('a', { key: i, href: s.href, style: link }, s.label))
      ),
      React.createElement('div', { style: col },
        React.createElement('span', { style: label }, 'お問い合わせ'),
        React.createElement('span', { style: { ...link, color: 'var(--color-text-on-dark-secondary)' } }, '些細なご相談でもお気軽にどうぞ'),
        React.createElement('a', { href: contactHref, style: { ...link, color: 'var(--color-accent-dark)' } }, 'フォームを表示')
      )
    ),
    React.createElement('div', { style: { borderTop: '1px solid var(--color-hairline-dark)', paddingTop: 20, fontSize: 12, color: 'var(--color-text-on-dark-tertiary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 } },
      React.createElement('span', null, `© ${year} ${wordmark}. All rights reserved.`),
      React.createElement('span', null, 'Tokyo · Kamakura')
    )
  );
}
