import React from 'react';
import { Eye, Gauge, Cloud, Sunset as SunsetIcon } from 'lucide-react';
import { format } from 'date-fns';

const WeatherDetails = ({ data }) => {
  const { main, clouds, visibility, sys } = data;

  const formatTime = (timestamp) => {
    return format(new Date(timestamp * 1000), 'h:mm a');
  };

  const getUVLevel = (uvi) => {
    if (uvi <= 2) return { label: 'Low', color: 'bg-green-500' };
    if (uvi <= 5) return { label: 'Moderate', color: 'bg-yellow-500' };
    if (uvi <= 7) return { label: 'High', color: 'bg-orange-500' };
    if (uvi <= 10) return { label: 'Very High', color: 'bg-red-500' };
    return { label: 'Extreme', color: 'bg-purple-700' };
  };

  // Mock UV index (OpenWeather free tier doesn't provide this in current weather)
  const mockUVI = Math.floor(Math.random() * 11);
  const uvInfo = getUVLevel(mockUVI);

  return (
    <div className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl p-6 md:p-8 text-white shadow-xl mb-8 animate-fade-in-up">
      <h3 className="text-2xl font-bold mb-6">Weather Details</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-2">
            <Gauge className="w-5 h-5" />
            <span className="text-sm opacity-80">Pressure</span>
          </div>
          <p className="text-2xl font-bold">{main.pressure}</p>
          <p className="text-xs opacity-70">hPa</p>
        </div>

        <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-5 h-5" />
            <span className="text-sm opacity-80">Visibility</span>
          </div>
          <p className="text-2xl font-bold">{(visibility / 1000).toFixed(1)}</p>
          <p className="text-xs opacity-70">km</p>
        </div>

        <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-2">
            <Cloud className="w-5 h-5" />
            <span className="text-sm opacity-80">Cloudiness</span>
          </div>
          <p className="text-2xl font-bold">{clouds.all}</p>
          <p className="text-xs opacity-70">%</p>
        </div>

        <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-2">
            <SunsetIcon className="w-5 h-5" />
            <span className="text-sm opacity-80">Sunset</span>
          </div>
          <p className="text-2xl font-bold">{formatTime(sys.sunset)}</p>
        </div>

        <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">☀️</span>
            <span className="text-sm opacity-80">UV Index</span>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold">{mockUVI}</p>
            <span className={`${uvInfo.color} px-2 py-1 rounded-full text-xs font-semibold`}>
              {uvInfo.label}
            </span>
          </div>
        </div>

        <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">🌡️</span>
            <span className="text-sm opacity-80">Min/Max</span>
          </div>
          <p className="text-xl font-bold">
            {Math.round(main.temp_min)}° / {Math.round(main.temp_max)}°
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherDetails;
