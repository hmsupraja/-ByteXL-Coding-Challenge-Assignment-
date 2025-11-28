import React, { useState } from "react";
export default function Converter() {
  const [amount, setAmount] = useState(1);
  const [to, setTo] = useState("USD");
  const [out, setOut] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function convert(e) {
    e?.preventDefault();
    setErr(null); setOut(null); setLoading(true);
    try {
      const r = await fetch(`/api/rates?from=INR&to=${to}&amount=${amount}`);
      const json = await r.json();
      if (!r.ok) throw new Error(json.error || "Conversion error");
      setOut(json);
    } catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div>
      <form onSubmit={convert} style={{ marginBottom: 12 }}>
        <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} min="0" step="any" style={{ padding: 8, marginRight: 8, width: 120 }} />
        <label style={{ marginRight: 8 }}>INR →</label>
        <select value={to} onChange={(e)=>setTo(e.target.value)} style={{ padding: 8, marginRight: 8 }}>
          <option>USD</option><option>EUR</option>
        </select>
        <button type="submit" style={{ padding: "8px 12px" }}>Convert</button>
      </form>
      {loading && <div>Converting…</div>}
      {err && <div style={{ color: "red" }}>{err}</div>}
      {out && (
        <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
          <div>{out.amount} {out.from} = {Number(out.result).toFixed(4)} {out.to}</div>
          <div>Rate: {out.rate ? Number(out.rate).toFixed(6) : "N/A"}</div>
          <div>Date: {out.date ?? "—"}</div>
        </div>
      )}
    </div>
  );
}
