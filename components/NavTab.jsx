import React from "react";
export default function NavTabs({ active, setActive }) {
  const tabs = ["Weather", "Converter", "Quotes"];
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => setActive(t)}
          style={{
            padding: "8px 12px",
            borderRadius: 8,
            border: active === t ? "2px solid #111" : "1px solid #ccc",
            background: active === t ? "#eee" : "#fff",
            cursor: "pointer"
          }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
