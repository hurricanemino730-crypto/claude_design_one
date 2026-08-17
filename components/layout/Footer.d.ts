/**
 * Global footer: sitemap, operated-sites list, contact prompt, copyright — always dark.
 */
export interface FooterLink { label: string; href?: string; }
export interface FooterProps {
  sitemap: FooterLink[];
  sites: FooterLink[];
  wordmark?: string;
  tagline?: string;
  contactHref?: string;
  year?: number;
}
export function Footer(props: FooterProps): JSX.Element;
