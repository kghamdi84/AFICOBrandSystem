export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: ({ value: string; label: string } | string)[];
  style?: React.CSSProperties;
  selectStyle?: React.CSSProperties;
}
export declare function Select(props: SelectProps): JSX.Element;
