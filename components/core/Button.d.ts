/**
 * Primary interactive control. Pill shape for calls-to-action, 8px rect for utility actions.
 */
export interface ButtonProps {
  /** Visual style. Pill variants for CTAs, utility for compact secondary actions, text for inline links. */
  variant?: 'primary' | 'primary-dark' | 'secondary' | 'secondary-dark' | 'utility' | 'utility-dark' | 'text';
  /** Renders as <a> when provided, otherwise <button>. */
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
}
export function Button(props: ButtonProps): JSX.Element;
