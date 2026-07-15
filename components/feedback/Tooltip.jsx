import React, { useState } from "react";

/** Hover tooltip — dark gray bubble above the child. */
export function Tooltip({ text, children, style }) {
  const [show, setShow] = useState(false);
  return (
    <span onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
      style={{ position: "relative", display: "inline-flex", ...style }}>
      {children}
      {show ? (
        <span role="tooltip" style={{
          position: "absolute", bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)",
          background: "var(--afico-text)", color: "#fff", fontFamily: "var(--font-body)",
          fontSize: "var(--fs-12)", lineHeight: 1.35, padding: "6px 10px",
          borderRadius: "var(--r-4)", whiteSpace: "nowrap", boxShadow: "var(--shadow-2)", zIndex: 50,
        }}>{text}</span>
      ) : null}
    </span>
  );
}
