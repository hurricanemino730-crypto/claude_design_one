/**
 * Compact JA/EN pill switch used inside the nav bar.
 */
export interface LanguageToggleProps {
  lang?: 'JA' | 'EN';
  onChange?: (lang: 'JA' | 'EN') => void;
}
export function LanguageToggle(props: LanguageToggleProps): JSX.Element;
