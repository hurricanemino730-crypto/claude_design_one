/**
 * Full-height tile for the four service directions; alternates light and dark tone across a grid.
 */
export interface ServiceFact { label: string; value: string; }
export interface ServiceTileProps {
  index?: string;
  eyebrow: string;
  title: string;
  description: string;
  facts?: ServiceFact[];
  ctaPrimary?: { label: string; href?: string };
  ctaSecondary?: { label: string };
  tone?: 'light' | 'dark';
}
export function ServiceTile(props: ServiceTileProps): JSX.Element;
