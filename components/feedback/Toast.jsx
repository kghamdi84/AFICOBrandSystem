import React from "react";

const TONES = {
  neutral: { accent: "var(--afico-gray)" },
  success: { accent: "var(--afico-yellow)" },
  error:   { accent: "var(--afico-red)" },
};

/** Inline toast / notice bar. tone: "neutral" | "success" | "error". Static positioning; place it yourself. */
export function Toast({ tone = "neutral", children, onDismiss, style }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <div role="status" style={{
      display: "flex", alignItems: "center", gap: 12,
      background: "#fff", border: "1px solid var(--afico-line)",
      borderRadius: "var(--r-8)", boxShadow: "var(--shadow-2)",
      padding: "10px 14px", fontFamily: "var(--font-body)",
      fontSize: "var(--fs-14)", color: "var(--afico-text)", ...style,
    }}>
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: t.accent, flex: "none" }}></span>
      <span style={{ flex: 1 }}>{children}</span>
      {onDismiss ? (
        <button onClick={onDismiss} aria-label="dismiss" style={{ all: "unset", cursor: "pointer", color: "var(--afico-ink-3)", fontSize: 14, lineHeight: 1 }}>×</button>
      ) : null}
    </div>
  );
}
