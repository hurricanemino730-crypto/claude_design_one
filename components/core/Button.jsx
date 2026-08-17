import React from 'react';

export function Button({ variant = 'primary', href, onClick, children, style, ...rest }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'var(--font-body)', fontSize: 17, fontWeight: 400,
    letterSpacing: 'var(--tracking-body)', cursor: 'pointer',
    border: '1px solid transparent', transition: 'background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)',
    textDecoration: 'none', whiteSpace: 'nowrap',
  };
  const variants = {
    primary: { borderRadius: 'var(--radius-pill)', padding: '12px 22px', background: 'var(--color-accent)', color: '#fff' },
    'primary-dark': { borderRadius: 'var(--radius-pill)', padding: '12px 22px', background: 'var(--color-accent-dark)', color: '#1d1d1f' },
    secondary: { borderRadius: 'var(--radius-pill)', padding: '11px 21px', background: 'transparent', color: 'var(--color-accent)', borderColor: 'var(--color-accent)' },
    'secondary-dark': { borderRadius: 'var(--radius-pill)', padding: '11px 21px', background: 'transparent', color: 'var(--color-accent-dark)', borderColor: 'var(--color-accent-dark)' },
    utility: { borderRadius: 'var(--radius-utility)', padding: '10px 16px', background: 'var(--color-parchment)', color: 'var(--color-ink)', fontSize: 14 },
    'utility-dark': { borderRadius: 'var(--radius-utility)', padding: '10px 16px', background: 'var(--color-dark-2)', color: 'var(--color-text-on-dark)', fontSize: 14 },
    text: { padding: '4px 0', background: 'transparent', color: 'var(--color-accent)', fontSize: 17 },
  };
  const Tag = href ? 'a' : 'button';
  return React.createElement(Tag, { href, onClick, style: { ...base, ...variants[variant], ...style }, ...rest }, children);
}
