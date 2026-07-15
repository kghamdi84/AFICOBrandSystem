import React, { useState } from "react";

const SIZES = {
  sm: { padding: "6px 14px", fontSize: 13, height: 32 },
  md: { padding: "8px 18px", fontSize: 14, height: 40 },
  lg: { padding: "10px 24px", fontSize: 16, height: 48 },
};

/** AFICO Button — primary (red), secondary (gray fill), outline, ghost. */
export function Button({ variant = "primary", size = "md", disabled = false, children, style, ...rest }) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const [focus, setFocus] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const variants = {
    primary: {
      background: hover ? "var(--afico-red-dark)" : "var(--afico-red)",
      color: "#fff", border: "1px solid transparent",
    },
    secondary: {
      background: hover ? "var(--afico-gray-40)" : "var(--afico-gray-20)",
      color: "var(--afico-text)", border: "1px solid transparent",
    },
    outline: {
      background: hover ? "var(--afico-red-08)" : "transparent",
      color: "var(--afico-red-dark)", border: "1px solid var(--afico-red)",
    },
    ghost: {
      background: hover ? "var(--afico-gray-20)" : "transparent",
      color: "var(--afico-text)", border: "1px solid transparent",
    },
  };
  return (
    <button
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{
        fontFamily: "var(--font-body)", fontWeight: 700,
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
        borderRadius: "var(--r-8)", cursor: disabled ? "default" : "pointer",
        transition: "background var(--dur-fast) var(--ease-standard), transform 80ms var(--ease-standard)",
        transform: press && !disabled ? "scale(.96)" : "none",
        opacity: disabled ? 0.38 : 1,
        boxShadow: focus ? "var(--shadow-glow-yellow)" : "none",
        outline: "none",
        ...(variants[variant] || variants.primary),
        ...s, ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
