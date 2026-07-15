export interface ToastProps {
  /** @default "neutral" */
  tone?: "neutral" | "success" | "error";
  children?: React.ReactNode;
  onDismiss?: () => void;
  style?: React.CSSProperties;
}
export declare function Toast(props: ToastProps): JSX.Element;
