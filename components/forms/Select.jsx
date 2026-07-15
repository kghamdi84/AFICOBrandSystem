import React, { useState } from "react";

/** Native select styled to match Input. options: [{value, label}] or strings. */
export function Select({ label, options = [], style, selectStyle, ...rest }) {
  const [focus, setFocus] = useState(false);
  return (
    <label style={{ display: "block", fontFamily: "var(--font-body)", ...style }}>
      {label ? <div style={{ fontSize: "var(--fs-12)", fontWeight: 700, color: "var(--afico-text)", marginBottom: 6 }}>{label}</div> : null}
      <select
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          width: "100%", boxSizing: "border-box", height: 40, padding: "0 10px",
          fontFamily: "var(--font-body)", fontSize: "var(--fs-14)", color: "var(--afico-text)",
          background: "#fff", borderRadius: "var(--r-4)", border: "1px solid var(--afico-line)",
          outline: "none", boxShadow: focus ? "var(--shadow-glow-yellow)" : "none",
          ...selectStyle,
        }}
        {...rest}
      >
        {options.map((o) => {
          const v = typeof o === "string" ? { value: o, label: o } : o;
          return <option key={v.value} value={v.value}>{v.label}</option>;
        })}
      </select>
    </label>
  );
}
