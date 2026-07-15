import React, { useState } from "react";

/** Underline tabs — active tab carries a red rule. items: [{id, label}] */
export function Tabs({ items = [], activeId, onChange, style, ...rest }) {
  const [internal, setInternal] = useState(items[0] && items[0].id);
  const active = activeId !== undefined ? activeId : internal;
  const select = (id) => { setInternal(id); if (onChange) onChange(id); };
  return (
    <div role="tablist" style={{
      display: "flex", gap: "var(--s-24)", borderBottom: "1px solid var(--afico-line)",
      fontFamily: "var(--font-body)", ...style,
    }} {...rest}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <button key={it.id} role="tab" aria-selected={on} onClick={() => select(it.id)} style={{
            all: "unset", cursor: "pointer", padding: "10px 2px", fontSize: "var(--fs-14)",
            fontWeight: on ? 700 : 400, color: on ? "var(--afico-text)" : "var(--afico-ink-2)",
            borderBottom: on ? "2px solid var(--afico-red)" : "2px solid transparent",
            marginBottom: -1, transition: "color var(--dur-fast) var(--ease-standard)",
          }}>{it.label}</button>
        );
      })}
    </div>
  );
}
