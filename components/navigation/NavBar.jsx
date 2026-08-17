import React from 'react';
import { LanguageToggle } from './LanguageToggle.jsx';
import { Button } from '../core/Button.jsx';

export function NavBar({ links = [], onLangChange, lang = 'JA' }) {
  return React.createElement('nav', {
    style: {
      display: 'flex', alignItems: 'center', gap: 28, height: 52,
      padding: '0 22px', background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 10,
    }
  },
    React.createElement('span', { style: { fontSize: 15, fontWeight: 600, color: '#fff', letterSpacing: 'var(--tracking-headline)', whiteSpace: 'nowrap' } }, 'kamakura.ai'),
    React.createElement(LanguageToggle, { lang, onChange: onLangChange }),
    React.createElement('div', { style: { display: 'flex', gap: 22, flex: 1, justifyContent: 'center', flexWrap: 'wrap' } },
      links.map((l, i) => React.createElement('a', {
        key: i, href: l.href || '#', style: { color: 'rgba(255,255,255,0.8)', fontSize: 12, textDecoration: 'none', letterSpacing: 'var(--tracking-caption)' }
      }, l.label))
    ),
    React.createElement(Button, { variant: 'utility-dark', href: '#contact' }, 'お問い合わせ')
  );
}
