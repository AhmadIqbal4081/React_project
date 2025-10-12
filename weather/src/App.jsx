import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const weatherCodeMap = {
  0: { t: "Clear sky", i: "sun" },
  1: { t: "Mainly clear", i: "sun" },
  2: { t: "Partly cloudy", i: "cloud-sun" },
  3: { t: "Overcast", i: "cloud" },
  45: { t: "Fog", i: "fog" },
  48: { t: "Rime fog", i: "fog" },
  51: { t: "Light drizzle", i: "drizzle" },
  61: { t: "Light rain", i: "rain" },
  71: { t: "Light snow", i: "snow" },
  95: { t: "Thunderstorm", i: "storm" },
};

function WeatherApp() {
  const [city, setCity] = useState("Lahore");
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [place, setPlace] = useState("—");
  const [tz, setTz] = useState("—");
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState("");

  // Toast helper
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  // Save recent searches
  const saveRecent = (name) => {
    const list = JSON.parse(localStorage.getItem("skylook-recent") || "[]");
    const next = [name, ...list.filter((x) => x.toLowerCase() !== name.toLowerCase())].slice(0, 8);
    localStorage.setItem("skylook-recent", JSON.stringify(next));
    setHistory(next);
  };

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("skylook-recent") || "[]");
    setHistory(stored);
    searchCity("Lahore"); // Default load
  }, []);

  // ========== API FUNCTIONS ==========
  async function geocode(q) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      q
    )}&count=1&language=en&format=json`;
    const res = await axios.get(url);
    if (!res.data.results || !res.data.results.length) throw new Error("No results");
    const r = res.data.results[0];
    return {
      name: `${r.name}${r.admin1 ? ", " + r.admin1 : ""}, ${r.country}`,
      lat: r.latitude,
      lon: r.longitude,
      tz: r.timezone,
    };
  }

  async function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast`;
    const res = await axios.get(url, {
      params: {
        latitude: lat,
        longitude: lon,
        current:
          "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
        hourly: "temperature_2m,weather_code",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "auto",
      },
    });
    return res.data;
  }

  // ========== SEARCH ==========
  async function searchCity(q) {
    try {
      const { name, lat, lon, tz } = await geocode(q);
      const data = await getWeather(lat, lon);
      setPlace(name);
      setTz(tz);
      setCurrent(data.current);
      setHourly(data.hourly);
      setDaily(data.daily);
      saveRecent(name);
    } catch (e) {
      showToast("Place not found.");
    }
  }

  // ========== HELPERS ==========
  const fmtTemp = (v) => `${Math.round(v)}°`;
  const fmtWind = (spd, deg) => {
    const dirs = [
      "N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW",
    ];
    return `${Math.round(spd)} km/h ${dirs[Math.round(deg / 22.5) % 16]}`;
  };
  const hourLabel = (iso) => new Date(iso).toLocaleTimeString([], { hour: "numeric" });
  const dayLabel = (iso) => new Date(iso).toLocaleDateString([], { weekday: "short" });

  // ========== UI ==========
  return (
    <div className="app">


      <main>
        {/* Current Weather */}
        <section className="card">

           <div className="brand">
          <h1>🌤️ SkyLook</h1>
          {/* <div className="tag">Beautiful Weather Checker</div> */}
        </div>
          <div className="search">
          <input
            type="text"
            placeholder="Search city…"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchCity(city)}
          />
          <button className="btn" onClick={() => searchCity(city)}>
            Check
          </button>
        </div>

          <div className="head">
            <div style={{ fontWeight: 700 }}>Current Weather</div>
            <div className="tag">{place}</div>
          </div>
          {current ? (
            <div className="body current">
              <div>
                <div className="desc">
                  <div style={{ fontSize: 20, fontWeight: 700 }}>
                    {weatherCodeMap[current.weather_code]?.t || "—"}
                  </div>
                </div>
                <div className="temp">{fmtTemp(current.temperature_2m)}</div>
                <div className="kpi">
                  
                  
                </div>
              </div>
            </div>
          ) : (
            <p style={{ padding: 20 }}>Loading...</p>
          )}

          <div className="head">
            <div style={{ fontWeight: 700 }}>7-Day Outlook</div>
            <div className="tag">{tz}</div>
          </div>
          <div className="body">
            <div className="daily">
              {daily?.time?.slice(0, 7).map((d, i) => (
                <div key={i} className="chip">
                  <div className="t">{dayLabel(d)}</div>
                  <div>
                    {Math.round(daily.temperature_2m_min[i])}° /{" "}
                    {Math.round(daily.temperature_2m_max[i])}°
                  </div>
                </div>
              ))}
            </div>
           
          </div>
        </section>

        {/* Daily Forecast */}
        {/* <aside className="card">
           <div style={{ marginTop: 16 }}>
              <div className="label">Recent searches</div>
              <div className="history">
                {history.map((h, i) => (
                  <button key={i} className="hbtn" onClick={() => searchCity(h)}>
                    {h}
                  </button>
                ))}
              </div>
            </div>
        </aside> */}
      </main>

      {/* Toast */}
      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}

export default WeatherApp;
