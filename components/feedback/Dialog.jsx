import React from "react";
import { Button } from "../core/Button.jsx";

/** Modal dialog — shadow-3, 12px radius, scrim. Render only when open. */
export function Dialog({ open = false, title, children, confirmLabel = "confirm", cancelLabel = "cancel", onConfirm, onCancel, danger = false }) {
  if (!open) return null;
  return (
    <div onClick={onCancel} style={{
      position: "fixed", inset: 0, background: "rgba(60,61,62,.4)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
    }}>
      <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} style={{
        background: "#fff", borderRadius: "var(--r-12)", boxShadow: "var(--shadow-3)",
        width: "min(440px, calc(100vw - 48px))", padding: "var(--s-24)",
        fontFamily: "var(--font-body)", color: "var(--afico-text)",
      }}>
        {title ? <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-20)", marginBottom: 10 }}>{title}</div> : null}
        <div style={{ fontSize: "var(--fs-14)", lineHeight: 1.5 }}>{children}</div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: "var(--s-24)" }}>
          <Button variant="ghost" onClick={onCancel}>{cancelLabel}</Button>
          <Button variant={danger ? "primary" : "primary"} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
