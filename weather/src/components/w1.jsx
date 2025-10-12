/*
Separated React component + CSS files for the Weather App

Files created inside this single canvas document:
1) src/WeatherApp.jsx  — main React component
2) src/WeatherApp.css  — all styles extracted from the single-file version

Usage:
1. Create a React app (create-react-app or Vite).
2. Put these files in src/.
3. Add your OpenWeatherMap key to a .env: REACT_APP_OWM_KEY=your_key
4. In App.js import: import WeatherApp from './WeatherApp';
5. Ensure the CSS is imported at top of WeatherApp.jsx: import './WeatherApp.css';
6. Run the app (npm start / yarn dev)

Notes:
- The component fetches geocoding + onecall weather data from OpenWeatherMap.
- The CSS file contains animations, responsive layout, and all visual rules.
- If you want Tailwind or separate components (Header, Forecast, HourCard), tell me and I'll split it further.
*/

// -----------------------------
// src/WeatherApp.jsx
// -----------------------------
import React, { useEffect, useState } from 'react';
import './WeatherApp.css';

const API_KEY = process.env.REACT_APP_OWM_KEY || 'REPLACE_WITH_YOUR_KEY';

export default function WeatherApp() {
  const [query, setQuery] = useState('Karachi');
  const [coords, setCoords] = useState(null);
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [units, setUnits] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState('current');

  useEffect(() => { handleSearch(query); /* eslint-disable-next-line */ }, []);

  async function geocodeCity(city) {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocoding failed');
    const data = await res.json();
    if (!data || data.length === 0) throw new Error('City not found');
    return { lat: data[0].lat, lon: data[0].lon, name: data[0].name, country: data[0].country };
  }

  async function fetchWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&units=${units}&exclude=minutely,alerts&appid=${API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather fetch failed');
    return await res.json();
  }

  async function handleSearch(city) {
    try {
      setError(''); setLoading(true);
      const g = await geocodeCity(city);
      setCoords(g);
      const w = await fetchWeatherByCoords(g.lat, g.lon);
      setCurrent(w.current);
      setHourly(w.hourly.slice(0, 24));
      setDaily(w.daily.slice(0, 7));
      setView('current');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function formatTime(ts, timezoneOffset = 0, opts = {}) {
    const date = new Date((ts + timezoneOffset) * 1000);
    return date.toLocaleString([], opts);
  }

  function tempUnit() { return units === 'metric' ? '°C' : '°F'; }
  function weatherIcon(icon) { return `https://openweathermap.org/img/wn/${icon}@2x.png`; }

  return (
    <div className="weather-app-root">
      <div className="card">
        <header className="card-header">
          <div className="brand">
            <img className="logo" src="https://images.unsplash.com/photo-1501973801540-537f08ccae7b?q=80&w=240&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="logo" />
            <h1>SkySight</h1>
          </div>
          <div className="controls">
            <input
              className="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
              placeholder="Search city, e.g. London"
            />
            <button className="btn" onClick={() => handleSearch(query)} disabled={loading}>
              {loading ? 'Loading...' : 'Search'}
            </button>
            <div className="unit-toggle">
              <button className={units === 'metric' ? 'active' : ''} onClick={() => setUnits('metric')}>°C</button>
              <button className={units === 'imperial' ? 'active' : ''} onClick={() => setUnits('imperial')}>°F</button>
            </div>
          </div>
        </header>

        {error && <div className="error">{error}</div>}

        <main className="card-body">
          <aside className="left-panel">
            <div className="current-card" onClick={() => setView('current')}>
              {current ? (
                <>
                  <div className="current-top">
                    <img src={weatherIcon(current.weather[0].icon)} alt="icon" />
                    <div>
                      <div className="temp">{Math.round(current.temp)}{tempUnit()}</div>
                      <div className="desc">{current.weather[0].description}</div>
                    </div>
                  </div>
                  <div className="meta">
                    <div>Feels like: {Math.round(current.feels_like)}{tempUnit()}</div>
                    <div>Humidity: {current.humidity}%</div>
                    <div>Wind: {Math.round(current.wind_speed)} {units === 'metric' ? 'm/s' : 'mph'}</div>
                  </div>
                </>
              ) : (
                <div className="placeholder">Search a city to see weather</div>
              )}
            </div>

            <nav className="view-nav">
              <button className={view === 'current' ? 'active' : ''} onClick={() => setView('current')}>Now</button>
              <button className={view === 'hourly' ? 'active' : ''} onClick={() => setView('hourly')}>24h</button>
              <button className={view === 'daily' ? 'active' : ''} onClick={() => setView('daily')}>7 days</button>
            </nav>

            <div className="attribution">Data — OpenWeatherMap</div>
          </aside>

          <section className="right-panel">
            <div className="weather-bg" />

            {view === 'current' && current && (
              <div className="detail animate-fade">
                <h2>{coords ? `${coords.name}, ${coords.country}` : ''}</h2>
                <div className="current-expanded">
                  <img src={weatherIcon(current.weather[0].icon)} alt="icon" />
                  <div>
                    <div className="big-temp">{Math.round(current.temp)}{tempUnit()}</div>
                    <div className="sun-times">
                      <div>Sunrise: {formatTime(current.sunrise, 0, { hour: '2-digit', minute: '2-digit' })}</div>
                      <div>Sunset: {formatTime(current.sunset, 0, { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                  </div>
                </div>

                <div className="extra-grid">
                  <div>UV Index: {current.uvi}</div>
                  <div>Pressure: {current.pressure} hPa</div>
                  <div>Visibility: {current.visibility / 1000} km</div>
                </div>
              </div>
            )}

            {view === 'hourly' && hourly.length > 0 && (
              <div className="hourly animate-slide-up">
                <h3>Next 24 hours</h3>
                <div className="hour-list">
                  {hourly.map((h, i) => (
                    <div key={i} className="hour-cell">
                      <div className="hour-time">{new Date(h.dt * 1000).toLocaleTimeString([], { hour: '2-digit' })}</div>
                      <img src={weatherIcon(h.weather[0].icon)} alt="icon" />
                      <div className="hour-temp">{Math.round(h.temp)}{tempUnit()}</div>
                      <div className="pop">{Math.round((h.pop || 0) * 100)}%</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {view === 'daily' && daily.length > 0 && (
              <div className="daily animate-fade">
                <h3>7-day forecast</h3>
                <div className="daily-list">
                  {daily.map((d, i) => (
                    <div key={i} className="day-cell">
                      <div className="day-name">{new Date(d.dt * 1000).toLocaleDateString([], { weekday: 'short' })}</div>
                      <img src={weatherIcon(d.weather[0].icon)} alt="icon" />
                      <div className="range">{Math.round(d.temp.max)}{tempUnit()} / {Math.round(d.temp.min)}{tempUnit()}</div>
                      <div className="desc-small">{d.weather[0].main}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </section>
        </main>

        <footer className="card-footer">
          <div>Built with ❤️ — change API key in .env as instructed</div>
          <div className="credits">Animations: CSS keyframes • Icons: OpenWeather</div>
        </footer>
      </div>
    </div>
  );
}


// -----------------------------
// src/WeatherApp.css
// -----------------------------
