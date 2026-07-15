import React, { useState } from "react";

/** Text input — 4px radius, hairline, yellow focus ring. */
export function Input({ label, hint, error, style, inputStyle, ...rest }) {
  const [focus, setFocus] = useState(false);
  return (
    <label style={{ display: "block", fontFamily: "var(--font-body)", ...style }}>
      {label ? <div style={{ fontSize: "var(--fs-12)", fontWeight: 700, color: "var(--afico-text)", marginBottom: 6 }}>{label}</div> : null}
      <input
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          width: "100%", boxSizing: "border-box", height: 40, padding: "0 12px",
          fontFamily: "var(--font-body)", fontSize: "var(--fs-14)", color: "var(--afico-text)",
          background: "#fff", borderRadius: "var(--r-4)",
          border: `1px solid ${error ? "var(--afico-red)" : "var(--afico-line)"}`,
          outline: "none", boxShadow: focus ? "var(--shadow-glow-yellow)" : "none",
          transition: "box-shadow var(--dur-fast) var(--ease-standard)",
          ...inputStyle,
        }}
        {...rest}
      />
      {error ? <div style={{ fontSize: "var(--fs-12)", color: "var(--afico-red-dark)", marginTop: 5 }}>{error}</div>
        : hint ? <div style={{ fontSize: "var(--fs-12)", color: "var(--afico-ink-3)", marginTop: 5 }}>{hint}</div> : null}
    </label>
  );
}
