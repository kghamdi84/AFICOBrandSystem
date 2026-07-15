export interface RadioProps {
  name?: string;
  options: { value: string; label: React.ReactNode }[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function Radio(props: RadioProps): JSX.Element;
