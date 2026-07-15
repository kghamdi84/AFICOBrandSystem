export interface CardProps {
  /** "line" = 1px hairline, "elevated" = shadow-2. @default "line" */
  variant?: "line" | "elevated";
  /** Lowercase red eyebrow above the title. */
  eyebrow?: string;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Card(props: CardProps): JSX.Element;
