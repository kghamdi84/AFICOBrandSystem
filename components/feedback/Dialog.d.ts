export interface DialogProps {
  open?: boolean;
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** @default "confirm" */
  confirmLabel?: string;
  /** @default "cancel" */
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  danger?: boolean;
}
export declare function Dialog(props: DialogProps): JSX.Element;
