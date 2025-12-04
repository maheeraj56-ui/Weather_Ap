import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Sun, Moon, Loader2, Thermometer as TempIcon } from 'lucide-react';
import CurrentWeather from './CurrentWeather';
import Forecast from './Forecast';
import HourlyForecast from './HourlyForecast';
import AirQuality from './AirQuality';
import WeatherDetails from './WeatherDetails';
import FavoriteCities from './FavoriteCities';
import WeatherMap from './WeatherMap';

const API_KEY = 'f490393af98eaad62d55af92582caa02';

const WeatherApp = () => {
  const [query, setQuery] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [units, setUnits] = useState('metric'); // metric or imperial

  useEffect(() => {
    // Check system preference for dark mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
    // Auto detect location
    handleLocationClick();
  }, []);

  const fetchWeather = async (lat, lon, city) => {
    setLoading(true);
    setError(null);
    try {
      let weatherUrl = `https://api.openweathermap.org/data/2.5/weather?appid=${API_KEY}&units=${units}`;
      let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?appid=${API_KEY}&units=${units}`;

      if (city) {
        weatherUrl += `&q=${city}`;
        forecastUrl += `&q=${city}`;
      } else {
        weatherUrl += `&lat=${lat}&lon=${lon}`;
        forecastUrl += `&lat=${lat}&lon=${lon}`;
      }

      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(weatherUrl),
        axios.get(forecastUrl)
      ]);

      setWeather(weatherRes.data);
      setForecast(forecastRes.data);

      // Fetch air quality data using coordinates
      const aqUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${weatherRes.data.coord.lat}&lon=${weatherRes.data.coord.lon}&appid=${API_KEY}`;
      try {
        const aqRes = await axios.get(aqUrl);
        setAirQuality(aqRes.data);
      } catch (aqErr) {
        console.log('Air quality data not available');
        setAirQuality(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeather(null, null, query);
    }
  };

  const handleLocationClick = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          setError('Location access denied. Please search for a city.');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 p-4 md:p-8 flex flex-col items-center overflow-x-hidden">
        
        {/* Header / Search */}
        <div className="w-full max-w-4xl flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold text-white drop-shadow-md">Atmosphere</h1>
          
          <form onSubmit={handleSearch} className="flex items-center bg-white/20 backdrop-blur-md rounded-full px-4 py-2 shadow-lg w-full md:w-auto border border-white/10">
            <Search className="text-white w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Search city..."
              className="bg-transparent border-none outline-none text-white placeholder-gray-200 w-full md:w-64"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>

          <div className="flex gap-2">
            <button 
              onClick={handleLocationClick}
              className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all border border-white/10"
              title="Use current location"
            >
              <MapPin className="w-5 h-5" />
            </button>
            <button 
              onClick={() => {
                const newUnits = units === 'metric' ? 'imperial' : 'metric';
                setUnits(newUnits);
                if (weather) {
                  fetchWeather(weather.coord.lat, weather.coord.lon);
                }
              }}
              className="px-3 py-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all border border-white/10 flex items-center gap-1"
              title="Toggle temperature unit"
            >
              <TempIcon className="w-4 h-4" />
              <span className="text-sm font-semibold">{units === 'metric' ? '°C' : '°F'}</span>
            </button>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all border border-white/10"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="w-full max-w-4xl">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-10 h-10 text-white animate-spin" />
            </div>
          ) : error ? (
            <div className="text-center text-white bg-red-500/50 p-4 rounded-xl backdrop-blur-md border border-red-400/30">
              {error}
            </div>
          ) : (
            <>
              {weather && (
                <>
                  <FavoriteCities 
                    onCitySelect={(city) => fetchWeather(null, null, city)} 
                    currentCity={weather.name}
                  />
                  <CurrentWeather data={weather} />
                  <HourlyForecast data={forecast} />
                  <WeatherDetails data={weather} />
                  <WeatherMap weather={weather} />
                  <AirQuality data={airQuality} />
                  <Forecast data={forecast} />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;
