import React, { useState } from "react";

/** Checkbox — red fill when checked. Controlled (checked/onChange) or uncontrolled. */
export function Checkbox({ label, checked, defaultChecked = false, onChange, disabled = false, style }) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked !== undefined ? checked : internal;
  const toggle = () => { if (disabled) return; setInternal(!on); if (onChange) onChange(!on); };
  return (
    <label onClick={toggle} style={{
      display: "inline-flex", alignItems: "center", gap: 8, cursor: disabled ? "default" : "pointer",
      fontFamily: "var(--font-body)", fontSize: "var(--fs-14)", color: "var(--afico-text)",
      opacity: disabled ? 0.38 : 1, userSelect: "none", ...style,
    }}>
      <span aria-checked={on} role="checkbox" style={{
        width: 18, height: 18, borderRadius: "var(--r-4)", boxSizing: "border-box",
        border: on ? "none" : "1px solid var(--afico-ink-3)",
        background: on ? "var(--afico-red)" : "#fff",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        transition: "background var(--dur-fast) var(--ease-standard)",
      }}>
        {on ? (
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M2 6.5L4.7 9L10 3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </span>
      {label}
    </label>
  );
}
