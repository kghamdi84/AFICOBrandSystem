export interface BadgeProps {
  /** Corporate color tones only. @default "gray" */
  tone?: "red" | "yellow" | "gray" | "outline";
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Badge(props: BadgeProps): JSX.Element;
