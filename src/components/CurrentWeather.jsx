import React from 'react';
import { Wind, Droplets, Thermometer, Sunrise, Sunset } from 'lucide-react';
import { format } from 'date-fns';

const CurrentWeather = ({ data }) => {
  const { main, weather, wind, sys, name, dt } = data;
  
  const formatTime = (timestamp) => {
    return format(new Date(timestamp * 1000), 'h:mm a');
  };

  return (
    <div className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl p-6 md:p-10 text-white shadow-xl mb-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center">
        
        <div className="text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-4xl font-bold mb-2">{name}, {sys.country}</h2>
          <p className="text-lg opacity-90">{format(new Date(dt * 1000), 'EEEE, d MMMM')}</p>
          <div className="flex items-center justify-center md:justify-start mt-4">
            <img 
              src={`https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`} 
              alt={weather[0].description} 
              className="w-24 h-24"
            />
            <div className="ml-2">
              <h3 className="text-6xl font-bold">{Math.round(main.temp)}°</h3>
              <p className="text-xl capitalize">{weather[0].description}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-8 w-full md:w-auto">
          <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-2 mb-1">
              <Thermometer className="w-5 h-5" />
              <span className="text-sm opacity-80">Feels Like</span>
            </div>
            <span className="text-xl font-bold">{Math.round(main.feels_like)}°</span>
          </div>
          
          <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-2 mb-1">
              <Droplets className="w-5 h-5" />
              <span className="text-sm opacity-80">Humidity</span>
            </div>
            <span className="text-xl font-bold">{main.humidity}%</span>
          </div>

          <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-2 mb-1">
              <Wind className="w-5 h-5" />
              <span className="text-sm opacity-80">Wind</span>
            </div>
            <span className="text-xl font-bold">{wind.speed} m/s</span>
          </div>

          <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-2 mb-1">
              <Sunrise className="w-5 h-5" />
              <span className="text-sm opacity-80">Sunrise</span>
            </div>
            <span className="text-xl font-bold">{formatTime(sys.sunrise)}</span>
          </div>

          <div className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-2 mb-1">
              <Sunset className="w-5 h-5" />
              <span className="text-sm opacity-80">Sunset</span>
            </div>
            <span className="text-xl font-bold">{formatTime(sys.sunset)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
