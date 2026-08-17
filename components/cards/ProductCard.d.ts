/**
 * Product showcase block for GoOCR / Kokai Data on a parchment surface.
 */
export interface ProductTag { }
export interface ProductFeature { title: string; body: string; }
export interface ProductCardProps {
  name: string;
  tagline: string;
  description: string;
  href?: string;
  tags?: string[];
  features?: ProductFeature[];
}
export function ProductCard(props: ProductCardProps): JSX.Element;
