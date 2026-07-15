import React, { useState } from "react";

/** Switch — red track when on. Controlled (checked/onChange) or uncontrolled. */
export function Switch({ label, checked, defaultChecked = false, onChange, disabled = false, style }) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked !== undefined ? checked : internal;
  const toggle = () => { if (disabled) return; setInternal(!on); if (onChange) onChange(!on); };
  return (
    <label onClick={toggle} style={{
      display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "default" : "pointer",
      fontFamily: "var(--font-body)", fontSize: "var(--fs-14)", color: "var(--afico-text)",
      opacity: disabled ? 0.38 : 1, userSelect: "none", ...style,
    }}>
      <span role="switch" aria-checked={on} style={{
        width: 36, height: 20, borderRadius: "var(--r-pill)", position: "relative",
        background: on ? "var(--afico-red)" : "var(--afico-gray)",
        transition: "background var(--dur-base) var(--ease-standard)", flex: "none",
      }}>
        <span style={{
          position: "absolute", top: 2, left: on ? 18 : 2, width: 16, height: 16,
          borderRadius: "50%", background: "#fff", boxShadow: "var(--shadow-1)",
          transition: "left var(--dur-base) var(--ease-standard)",
        }}></span>
      </span>
      {label}
    </label>
  );
}
