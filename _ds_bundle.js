/* @ds-bundle: {"format":4,"namespace":"KamakuraAiDesignSystem_9491db","components":[{"name":"ProductCard","sourcePath":"components/cards/ProductCard.jsx"},{"name":"ServiceTile","sourcePath":"components/cards/ServiceTile.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Footer","sourcePath":"components/layout/Footer.jsx"},{"name":"LanguageToggle","sourcePath":"components/navigation/LanguageToggle.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"}],"sourceHashes":{"components/cards/ProductCard.jsx":"cb86bdfa53b6","components/cards/ServiceTile.jsx":"da5aa7e85d02","components/core/Button.jsx":"dd048ca0785c","components/core/Eyebrow.jsx":"66d6ce53d5b7","components/layout/Footer.jsx":"0479cacc7ed1","components/navigation/LanguageToggle.jsx":"49a592b36272","components/navigation/NavBar.jsx":"4408207374b8"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.KamakuraAiDesignSystem_9491db = window.KamakuraAiDesignSystem_9491db || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function Button({
  variant = 'primary',
  href,
  onClick,
  children,
  style,
  ...rest
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-body)',
    fontSize: 17,
    fontWeight: 400,
    letterSpacing: 'var(--tracking-body)',
    cursor: 'pointer',
    border: '1px solid transparent',
    transition: 'background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)',
    textDecoration: 'none',
    whiteSpace: 'nowrap'
  };
  const variants = {
    primary: {
      borderRadius: 'var(--radius-pill)',
      padding: '12px 22px',
      background: 'var(--color-accent)',
      color: '#fff'
    },
    'primary-dark': {
      borderRadius: 'var(--radius-pill)',
      padding: '12px 22px',
      background: 'var(--color-accent-dark)',
      color: '#1d1d1f'
    },
    secondary: {
      borderRadius: 'var(--radius-pill)',
      padding: '11px 21px',
      background: 'transparent',
      color: 'var(--color-accent)',
      borderColor: 'var(--color-accent)'
    },
    'secondary-dark': {
      borderRadius: 'var(--radius-pill)',
      padding: '11px 21px',
      background: 'transparent',
      color: 'var(--color-accent-dark)',
      borderColor: 'var(--color-accent-dark)'
    },
    utility: {
      borderRadius: 'var(--radius-utility)',
      padding: '10px 16px',
      background: 'var(--color-parchment)',
      color: 'var(--color-ink)',
      fontSize: 14
    },
    'utility-dark': {
      borderRadius: 'var(--radius-utility)',
      padding: '10px 16px',
      background: 'var(--color-dark-2)',
      color: 'var(--color-text-on-dark)',
      fontSize: 14
    },
    text: {
      padding: '4px 0',
      background: 'transparent',
      color: 'var(--color-accent)',
      fontSize: 17
    }
  };
  const Tag = href ? 'a' : 'button';
  return React.createElement(Tag, {
    href,
    onClick,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    ...rest
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/ProductCard.jsx
try { (() => {
function ProductCard({
  name,
  tagline,
  description,
  href,
  tags = [],
  features = []
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--color-parchment)',
      padding: '48px 40px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, React.createElement('span', {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-accent)',
      letterSpacing: 'var(--tracking-eyebrow)'
    }
  }, name), React.createElement('h3', {
    style: {
      fontSize: 32,
      fontWeight: 600,
      margin: 0,
      letterSpacing: 'var(--tracking-headline)',
      color: 'var(--color-ink)'
    }
  }, tagline), React.createElement('p', {
    style: {
      fontSize: 17,
      lineHeight: 1.47,
      margin: 0,
      color: 'var(--color-ink-secondary)',
      maxWidth: 520
    }
  }, description), tags.length > 0 && React.createElement('div', {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, tags.map((t, i) => React.createElement('span', {
    key: i,
    style: {
      fontSize: 13,
      padding: '6px 12px',
      borderRadius: 'var(--radius-utility)',
      background: 'var(--color-white)',
      color: 'var(--color-ink-secondary)'
    }
  }, t))), features.length > 0 && React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 4
    }
  }, features.map((f, i) => React.createElement('div', {
    key: i
  }, React.createElement('div', {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--color-ink)'
    }
  }, f.title), React.createElement('div', {
    style: {
      fontSize: 14,
      color: 'var(--color-ink-secondary)'
    }
  }, f.body)))), React.createElement(__ds_scope.Button, {
    variant: 'primary',
    href
  }, name + ' を見る'));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  tone = 'light',
  style
}) {
  const color = tone === 'dark' ? 'var(--color-text-on-dark-secondary)' : 'var(--color-ink-secondary)';
  return React.createElement('span', {
    style: {
      display: 'block',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-eyebrow)',
      textTransform: 'none',
      color,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/cards/ServiceTile.jsx
try { (() => {
function ServiceTile({
  index,
  eyebrow,
  title,
  description,
  facts = [],
  ctaPrimary,
  ctaSecondary,
  tone = 'light'
}) {
  const dark = tone === 'dark';
  return React.createElement('div', {
    style: {
      background: dark ? 'var(--color-dark-1)' : 'var(--color-white)',
      color: dark ? 'var(--color-text-on-dark)' : 'var(--color-ink)',
      padding: '56px 40px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, React.createElement('span', {
    style: {
      fontSize: 13,
      color: dark ? 'var(--color-text-on-dark-tertiary)' : 'var(--color-ink-tertiary)'
    }
  }, index), React.createElement(__ds_scope.Eyebrow, {
    tone: dark ? 'dark' : 'light'
  }, eyebrow), React.createElement('h3', {
    style: {
      fontSize: 28,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-headline)',
      margin: 0,
      lineHeight: 1.15
    }
  }, title), React.createElement('p', {
    style: {
      fontSize: 17,
      lineHeight: 1.47,
      letterSpacing: 'var(--tracking-body)',
      margin: 0,
      color: dark ? 'var(--color-text-on-dark-secondary)' : 'var(--color-ink-secondary)',
      maxWidth: 480
    }
  }, description), facts.length > 0 && React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginTop: 4
    }
  }, facts.map((f, i) => React.createElement('div', {
    key: i,
    style: {
      fontSize: 14,
      color: dark ? 'var(--color-text-on-dark-secondary)' : 'var(--color-ink-secondary)'
    }
  }, React.createElement('strong', {
    style: {
      fontWeight: 600,
      color: dark ? 'var(--color-text-on-dark)' : 'var(--color-ink)'
    }
  }, f.label + ' '), f.value))), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 8,
      flexWrap: 'wrap'
    }
  }, ctaPrimary && React.createElement(__ds_scope.Button, {
    variant: dark ? 'primary-dark' : 'primary',
    href: ctaPrimary.href
  }, ctaPrimary.label), ctaSecondary && React.createElement(__ds_scope.Button, {
    variant: 'text'
  }, ctaSecondary.label)));
}
Object.assign(__ds_scope, { ServiceTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ServiceTile.jsx", error: String((e && e.message) || e) }); }

// components/layout/Footer.jsx
try { (() => {
function Footer({
  sitemap = [],
  sites = [],
  wordmark = 'kamakura.ai',
  tagline = 'Knowledge for Working AI',
  contactHref = '#contact',
  year = new Date().getFullYear()
}) {
  const col = {
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  };
  const label = {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--color-text-on-dark)',
    marginBottom: 4
  };
  const link = {
    fontSize: 13,
    color: 'var(--color-text-on-dark-secondary)',
    textDecoration: 'none'
  };
  return React.createElement('footer', {
    style: {
      background: 'var(--color-dark-1)',
      color: 'var(--color-text-on-dark)',
      padding: '64px 40px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: 48
    }
  }, React.createElement('div', {
    style: {
      fontSize: 13,
      letterSpacing: 'var(--tracking-eyebrow)',
      color: 'var(--color-text-on-dark-tertiary)'
    }
  }, tagline), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 64,
      flexWrap: 'wrap'
    }
  }, React.createElement('div', {
    style: col
  }, React.createElement('span', {
    style: label
  }, 'サイトマップ'), sitemap.map((s, i) => React.createElement('a', {
    key: i,
    href: s.href || '#',
    style: link
  }, s.label))), React.createElement('div', {
    style: col
  }, React.createElement('span', {
    style: label
  }, '運営サイト'), sites.map((s, i) => React.createElement('a', {
    key: i,
    href: s.href,
    style: link
  }, s.label))), React.createElement('div', {
    style: col
  }, React.createElement('span', {
    style: label
  }, 'お問い合わせ'), React.createElement('span', {
    style: {
      ...link,
      color: 'var(--color-text-on-dark-secondary)'
    }
  }, '些細なご相談でもお気軽にどうぞ'), React.createElement('a', {
    href: contactHref,
    style: {
      ...link,
      color: 'var(--color-accent-dark)'
    }
  }, 'フォームを表示'))), React.createElement('div', {
    style: {
      borderTop: '1px solid var(--color-hairline-dark)',
      paddingTop: 20,
      fontSize: 12,
      color: 'var(--color-text-on-dark-tertiary)',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 8
    }
  }, React.createElement('span', null, `© ${year} ${wordmark}. All rights reserved.`), React.createElement('span', null, 'Tokyo · Kamakura')));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/LanguageToggle.jsx
try { (() => {
function LanguageToggle({
  lang = 'JA',
  onChange
}) {
  const other = lang === 'JA' ? 'EN' : 'JA';
  return React.createElement('button', {
    onClick: () => onChange && onChange(other),
    style: {
      fontSize: 12,
      fontWeight: 400,
      color: 'rgba(255,255,255,0.8)',
      background: 'transparent',
      border: '1px solid rgba(255,255,255,0.3)',
      borderRadius: 'var(--radius-pill)',
      padding: '4px 10px',
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  }, `${lang}/${other}`);
}
Object.assign(__ds_scope, { LanguageToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/LanguageToggle.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function NavBar({
  links = [],
  onLangChange,
  lang = 'JA'
}) {
  return React.createElement('nav', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      height: 52,
      padding: '0 22px',
      background: 'rgba(0,0,0,0.82)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }
  }, React.createElement('span', {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: '#fff',
      letterSpacing: 'var(--tracking-headline)',
      whiteSpace: 'nowrap'
    }
  }, 'kamakura.ai'), React.createElement(__ds_scope.LanguageToggle, {
    lang,
    onChange: onLangChange
  }), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 22,
      flex: 1,
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, links.map((l, i) => React.createElement('a', {
    key: i,
    href: l.href || '#',
    style: {
      color: 'rgba(255,255,255,0.8)',
      fontSize: 12,
      textDecoration: 'none',
      letterSpacing: 'var(--tracking-caption)'
    }
  }, l.label))), React.createElement(__ds_scope.Button, {
    variant: 'utility-dark',
    href: '#contact'
  }, 'お問い合わせ'));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.ServiceTile = __ds_scope.ServiceTile;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.LanguageToggle = __ds_scope.LanguageToggle;

__ds_ns.NavBar = __ds_scope.NavBar;

})();
