import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { createDevTools } from 'redux-devtools';
import LogMonitor from 'redux-devtools-log-monitor';
import DockMonitor from 'redux-devtools-dock-monitor';
/*import { Routes } from 'config';*/

const DevTools = createDevTools(
  <DockMonitor toggleVisibilityKey="ctrl-h"
               changePositionKey="ctrl-q"
               defaultIsVisible={ false }>
    <LogMonitor theme="tomorrow" />
  </DockMonitor>
);

const Weather = ({ city = 'London' }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Assumption: you have an API endpoint like https://api.example.com/weather?q={city}&appid={API_KEY}
    // Replace `YOUR_WEATHER_API_URL` and include any query params your API requires.
    const API_URL = `https://api.example.com/weather?q=${encodeURIComponent(city)}&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;

    axios.get(API_URL)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Error fetching weather');
        setLoading(false);
      });
  }, [city]);

  if (loading) return <div>Loading weather…</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return null;

  return (
    <div>
      <h3>Weather for {city}</h3>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default DevTools;
