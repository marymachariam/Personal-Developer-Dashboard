import React, { useState, useEffect, useCallback } from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Eye, Thermometer, MapPin, RefreshCw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const WMO_CODES = {
  0: { label: 'Clear sky', Icon: Sun },
  1: { label: 'Mainly clear', Icon: Sun },
  2: { label: 'Partly cloudy', Icon: Cloud },
  3: { label: 'Overcast', Icon: Cloud },
  45: { label: 'Foggy', Icon: Cloud },
  48: { label: 'Icy fog', Icon: Cloud },
  51: { label: 'Light drizzle', Icon: CloudRain },
  53: { label: 'Drizzle', Icon: CloudRain },
  61: { label: 'Light rain', Icon: CloudRain },
  63: { label: 'Rain', Icon: CloudRain },
  71: { label: 'Light snow', Icon: CloudSnow },
  73: { label: 'Snow', Icon: CloudSnow },
  80: { label: 'Rain showers', Icon: CloudRain },
  95: { label: 'Thunderstorm', Icon: CloudRain },
};

const getWeatherInfo = (code) => WMO_CODES[code] || { label: 'Unknown', Icon: Cloud };

export default function Weather() {
  const [city, setCity] = useLocalStorage('devdash-weather-city', '');
  const [inputVal, setInputVal] = useState(city);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useLocalStorage('devdash-weather-unit', 'celsius');

  const fetchWeather = useCallback(async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError('');
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`
      );
      const geoData = await geoRes.json();
      if (!geoData.results?.length) throw new Error('City not found');
      const { latitude, longitude, name, country } = geoData.results[0];

      const wRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,visibility` +
        `&temperature_unit=${unit}&wind_speed_unit=kmh&timezone=auto`
      );
      const wData = await wRes.json();
      setWeather({ ...wData.current, cityName: name, country });
    } catch (e) {
      setError(e.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, [unit]);

  useEffect(() => {
    if (city) fetchWeather(city);
  }, [city, fetchWeather]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    setCity(trimmed);
  };

  const tempLabel = unit === 'celsius' ? '°C' : '°F';

  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Cloud size={15} style={{ color: 'var(--accent-blue)' }} />
          <span className="section-label" style={{ margin: 0 }}>Weather</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="badge cursor-pointer hover:opacity-70" onClick={() => setUnit(u => u === 'celsius' ? 'fahrenheit' : 'celsius')}>
            {tempLabel}
          </button>
          {city && (
            <button className="btn" style={{ padding: '3px 8px' }} onClick={() => fetchWeather(city)}>
              <RefreshCw size={11} className={loading ? 'animate-spin' : ''} />
            </button>
          )}
        </div>
      </div>

      {!city ? (
        <form onSubmit={handleSubmit} className="space-y-2">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Enter your city for live weather</p>
          <div className="flex gap-2">
            <input className="input" value={inputVal} onChange={e => setInputVal(e.target.value)} placeholder="Amsterdam" />
            <button type="submit" className="btn btn-primary">Go</button>
          </div>
        </form>
      ) : loading ? (
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => <div key={i} className="h-8 rounded-lg animate-pulse" style={{ background: 'var(--bg2)' }} />)}
        </div>
      ) : error ? (
        <div className="space-y-2">
          <p className="text-xs" style={{ color: '#f87171' }}>{error}</p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input className="input" value={inputVal} onChange={e => setInputVal(e.target.value)} placeholder="City name" />
            <button type="submit" className="btn btn-primary">Go</button>
          </form>
        </div>
      ) : weather ? (() => {
        const { Icon, label } = getWeatherInfo(weather.weather_code);
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1 text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                  <MapPin size={10} /> {weather.cityName}, {weather.country}
                </div>
                <div className="stat-num" style={{ fontSize: '2.5rem' }}>
                  {Math.round(weather.temperature_2m)}{tempLabel}
                </div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  Feels like {Math.round(weather.apparent_temperature)}{tempLabel} · {label}
                </div>
              </div>
              <Icon size={48} style={{ color: 'var(--accent-blue)', opacity: 0.7 }} />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { Icon: Wind, label: 'Wind', value: `${Math.round(weather.wind_speed_10m)} km/h` },
                { Icon: Droplets, label: 'Humidity', value: `${weather.relative_humidity_2m}%` },
                { Icon: Eye, label: 'Visibility', value: `${(weather.visibility / 1000).toFixed(0)} km` },
              ].map(s => (
                <div key={s.label} className="text-center p-2 rounded-xl" style={{ background: 'var(--bg2)' }}>
                  <s.Icon size={14} className="mx-auto mb-1" style={{ color: 'var(--accent-blue)' }} />
                  <div className="text-xs font-medium" style={{ color: 'var(--text)' }}>{s.value}</div>
                  <div style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono', fontSize: '0.6rem' }}>{s.label.toUpperCase()}</div>
                </div>
              ))}
            </div>

            <button className="btn text-xs w-full justify-center" style={{ padding: '4px' }}
              onClick={() => { setCity(''); setWeather(null); setInputVal(''); }}>
              Change city
            </button>
          </div>
        );
      })() : null}
    </div>
  );
}
