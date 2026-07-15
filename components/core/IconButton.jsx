import React from "react";
import { Button } from "./Button.jsx";

/** Square Button for a single Lucide icon. */
export function IconButton({ label, size = "md", variant = "ghost", children, style, ...rest }) {
  const dims = { sm: 32, md: 40, lg: 48 }[size] || 40;
  return (
    <Button aria-label={label} title={label} variant={variant} size={size}
      style={{ width: dims, height: dims, padding: 0, ...style }} {...rest}>
      {children}
    </Button>
  );
}
