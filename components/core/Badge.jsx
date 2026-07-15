import React from "react";

const TONES = {
  red:    { background: "var(--afico-red)", color: "#fff" },
  yellow: { background: "var(--afico-yellow)", color: "var(--afico-text)" },
  gray:   { background: "var(--afico-gray-40)", color: "var(--afico-text)" },
  outline:{ background: "transparent", color: "var(--afico-ink-2)", boxShadow: "inset 0 0 0 1px var(--afico-line)" },
};

/** Small status pill in the corporate colors. tone: "red" | "yellow" | "gray" | "outline" */
export function Badge({ tone = "gray", children, style, ...rest }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "var(--fs-12)",
      padding: "3px 10px", borderRadius: "var(--r-pill)", letterSpacing: "0.02em",
      ...(TONES[tone] || TONES.gray), ...style,
    }} {...rest}>{children}</span>
  );
}
