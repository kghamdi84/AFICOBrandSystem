import React from "react";

/** Radio group. options: [{value, label}]; controlled via value/onChange. */
export function Radio({ name, options = [], value, onChange, disabled = false, style }) {
  return (
    <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: 10, ...style }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <label key={o.value} onClick={() => !disabled && onChange && onChange(o.value)} style={{
            display: "inline-flex", alignItems: "center", gap: 8, cursor: disabled ? "default" : "pointer",
            fontFamily: "var(--font-body)", fontSize: "var(--fs-14)", color: "var(--afico-text)",
            opacity: disabled ? 0.38 : 1, userSelect: "none",
          }}>
            <span role="radio" aria-checked={on} data-name={name} style={{
              width: 18, height: 18, borderRadius: "50%", boxSizing: "border-box",
              border: on ? "6px solid var(--afico-red)" : "1px solid var(--afico-ink-3)",
              background: "#fff", transition: "border var(--dur-fast) var(--ease-standard)",
            }}></span>
            {o.label}
          </label>
        );
      })}
    </div>
  );
}
