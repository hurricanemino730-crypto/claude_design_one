/**
 * Sticky global nav: wordmark, JA/EN toggle, section links, and a utility contact button on a translucent black bar.
 */
export interface NavLink { label: string; href?: string; }
export interface NavBarProps {
  links: NavLink[];
  lang?: 'JA' | 'EN';
  onLangChange?: (lang: 'JA' | 'EN') => void;
}
export function NavBar(props: NavBarProps): JSX.Element;
