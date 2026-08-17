/**
 * Small label set above a headline to name a section or direction (e.g. "Mission", "Direction 01").
 */
export interface EyebrowProps {
  tone?: 'light' | 'dark';
  children: React.ReactNode;
}
export function Eyebrow(props: EyebrowProps): JSX.Element;
