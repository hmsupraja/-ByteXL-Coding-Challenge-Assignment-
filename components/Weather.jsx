import React, { useState } from "react";
export default function Weather() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  async function fetchWeather(e) {
    e?.preventDefault();
    setErr(null); setData(null);
    if (!city.trim()) return setErr("Please enter a city name.");
    setLoading(true);
    try {
      const r = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      const json = await r.json();
      if (!r.ok) throw new Error(json.error || "Unknown error");
      setData(json);
    } catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div>
      <form onSubmit={fetchWeather} style={{ marginBottom: 12 }}>
        <input value={city} onChange={(e)=>setCity(e.target.value)} placeholder="Enter city" style={{ padding: 8, marginRight: 8 }} />
        <button type="submit" style={{ padding: "8px 12px" }}>Get</button>
      </form>
      {loading && <div>Loading weather…</div>}
      {err && <div style={{ color: "red" }}>{err}</div>}
      {data && (
        <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
          <h3>{data.city}{data.country ? `, ${data.country}` : ""}</h3>
          <div>{data.description}</div>
          <div>Temp: {data.tempC} °C (feels like {data.feelsLikeC} °C)</div>
          <div>Humidity: {data.humidity}%</div>
          <div>Wind: {data.windMs} m/s</div>
        </div>
      )}
    </div>
  );
}
