import React from "react";

/** Squared topic tag (r-4), optional remove handler. */
export function Tag({ children, onRemove, style, ...rest }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontFamily: "var(--font-body)", fontSize: "var(--fs-12)", color: "var(--afico-text)",
      background: "var(--afico-gray-20)", border: "1px solid var(--afico-line)",
      padding: "3px 8px", borderRadius: "var(--r-4)", ...style,
    }} {...rest}>
      {children}
      {onRemove ? (
        <button onClick={onRemove} aria-label="remove" style={{
          all: "unset", cursor: "pointer", lineHeight: 1, fontSize: 12, color: "var(--afico-ink-3)",
        }}>×</button>
      ) : null}
    </span>
  );
}
