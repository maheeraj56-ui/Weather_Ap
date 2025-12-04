import React from 'react';
import { format } from 'date-fns';
import { Clock } from 'lucide-react';

const HourlyForecast = ({ data }) => {
  // Get next 8 hours (24 hours / 3-hour intervals)
  const hourlyData = data.list.slice(0, 8);

  return (
    <div className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl p-6 md:p-8 text-white shadow-xl mb-8 animate-fade-in-up">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-6 h-6" />
        <h3 className="text-2xl font-bold">Hourly Forecast</h3>
      </div>
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 min-w-max pb-2">
          {hourlyData.map((hour) => (
            <div 
              key={hour.dt} 
              className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm hover:bg-white/30 hover:scale-105 transition-all duration-300 min-w-[100px]"
            >
              <p className="font-semibold mb-2 text-sm">
                {format(new Date(hour.dt * 1000), 'h:mm a')}
              </p>
              <img 
                src={`https://openweathermap.org/img/wn/${hour.weather[0].icon}@2x.png`} 
                alt={hour.weather[0].description} 
                className="w-12 h-12 mb-2"
              />
              <p className="text-xl font-bold mb-1">{Math.round(hour.main.temp)}°</p>
              <p className="text-xs opacity-80">💧 {hour.main.humidity}%</p>
              <p className="text-xs opacity-80 mt-1">💨 {hour.wind.speed} m/s</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
