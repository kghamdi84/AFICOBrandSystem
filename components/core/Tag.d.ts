export interface TagProps {
  children?: React.ReactNode;
  /** Renders an × affordance when provided. */
  onRemove?: () => void;
  style?: React.CSSProperties;
}
export declare function Tag(props: TagProps): JSX.Element;
