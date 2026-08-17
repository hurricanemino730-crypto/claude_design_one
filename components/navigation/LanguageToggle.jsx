import React from 'react';

export function LanguageToggle({ lang = 'JA', onChange }) {
  const other = lang === 'JA' ? 'EN' : 'JA';
  return React.createElement('button', {
    onClick: () => onChange && onChange(other),
    style: {
      fontSize: 12, fontWeight: 400, color: 'rgba(255,255,255,0.8)', background: 'transparent',
      border: '1px solid rgba(255,255,255,0.3)', borderRadius: 'var(--radius-pill)', padding: '4px 10px',
      cursor: 'pointer', whiteSpace: 'nowrap',
    }
  }, `${lang}/${other}`);
}
