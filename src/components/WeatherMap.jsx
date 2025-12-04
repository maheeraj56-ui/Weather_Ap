import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPin, Maximize2, Minimize2, Navigation } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to update map center when weather changes
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

const WeatherMap = ({ weather }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mapCenter, setMapCenter] = useState([0, 0]);

  useEffect(() => {
    if (weather) {
      setMapCenter([weather.coord.lat, weather.coord.lon]);
    }
  }, [weather]);

  if (!weather) return null;

  const getWeatherColor = (temp) => {
    if (temp < 0) return '#3b82f6'; // blue
    if (temp < 10) return '#06b6d4'; // cyan
    if (temp < 20) return '#10b981'; // green
    if (temp < 30) return '#f59e0b'; // orange
    return '#ef4444'; // red
  };

  // Create custom weather icon
  const weatherIcon = L.divIcon({
    className: 'custom-weather-marker',
    html: `
      <div style="position: relative;">
        <div style="
          background: ${getWeatherColor(weather.main.temp)};
          width: 40px;
          height: 40px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 3px solid white;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <span style="
            transform: rotate(45deg);
            color: white;
            font-weight: bold;
            font-size: 14px;
          ">${Math.round(weather.main.temp)}°</span>
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });

  return (
    <div className={`bg-white/30 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl p-6 md:p-8 text-white shadow-xl mb-8 animate-fade-in-up transition-all duration-500 ${isExpanded ? 'fixed inset-4 z-50 md:inset-8' : ''}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MapPin className="w-6 h-6" />
          <h3 className="text-2xl font-bold">Location Map</h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
          title={isExpanded ? 'Minimize' : 'Expand'}
        >
          {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
        </button>
      </div>

      <div className={`rounded-2xl overflow-hidden shadow-lg ${isExpanded ? 'h-[calc(100%-80px)]' : 'h-[400px]'}`}>
        <MapContainer
          center={mapCenter}
          zoom={isExpanded ? 12 : 10}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
          zoomControl={true}
        >
          <ChangeView center={mapCenter} zoom={isExpanded ? 12 : 10} />
          
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <Marker position={mapCenter} icon={weatherIcon}>
            <Popup>
              <div className="text-gray-800 p-2">
                <h3 className="font-bold text-lg mb-1">{weather.name}, {weather.sys.country}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <img 
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt={weather.weather[0].description}
                    className="w-12 h-12"
                  />
                  <div>
                    <p className="text-2xl font-bold">{Math.round(weather.main.temp)}°</p>
                    <p className="text-sm capitalize">{weather.weather[0].description}</p>
                  </div>
                </div>
                <div className="text-sm space-y-1">
                  <p>💧 Humidity: {weather.main.humidity}%</p>
                  <p>💨 Wind: {weather.wind.speed} m/s</p>
                  <p>🌡️ Feels like: {Math.round(weather.main.feels_like)}°</p>
                </div>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm opacity-80 flex-wrap gap-2">
        <p className="flex items-center gap-1">
          <Navigation className="w-4 h-4" />
          {weather.name}, {weather.sys.country}
        </p>
        <p>📍 Lat: {weather.coord.lat.toFixed(4)}, Lon: {weather.coord.lon.toFixed(4)}</p>
      </div>

      {isExpanded && (
        <div className="absolute inset-0 bg-black/50 -z-10 rounded-3xl" onClick={() => setIsExpanded(false)} />
      )}
    </div>
  );
};

export default WeatherMap;

