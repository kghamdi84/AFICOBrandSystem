import React from "react";

/** Surface card — 12px radius, hairline or shadow. variant: "line" | "elevated" */
export function Card({ variant = "line", eyebrow, title, children, footer, style, ...rest }) {
  return (
    <div style={{
      background: "var(--afico-surface)", borderRadius: "var(--r-12)",
      border: variant === "line" ? "1px solid var(--afico-line)" : "none",
      boxShadow: variant === "elevated" ? "var(--shadow-2)" : "none",
      padding: "var(--s-20)", fontFamily: "var(--font-body)", color: "var(--afico-text)",
      ...style,
    }} {...rest}>
      {eyebrow ? <div className="eyebrow" style={{ marginBottom: 6 }}>{eyebrow}</div> : null}
      {title ? <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-18)", marginBottom: 8 }}>{title}</div> : null}
      <div style={{ fontSize: "var(--fs-14)", lineHeight: 1.5 }}>{children}</div>
      {footer ? <div style={{ marginTop: "var(--s-16)", paddingTop: "var(--s-12)", borderTop: "1px solid var(--afico-line)", fontSize: "var(--fs-12)", color: "var(--afico-ink-3)" }}>{footer}</div> : null}
    </div>
  );
}
