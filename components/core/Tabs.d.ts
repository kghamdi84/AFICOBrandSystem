export interface TabsProps {
  items: { id: string; label: string }[];
  /** Controlled active tab id; omit for uncontrolled. */
  activeId?: string;
  onChange?: (id: string) => void;
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): JSX.Element;
