import React from 'react';
import { format } from 'date-fns';

const Forecast = ({ data }) => {
  // Filter to get one forecast per day (e.g., around noon)
  const dailyForecasts = data.list.filter((reading) => reading.dt_txt.includes("12:00:00"));

  return (
    <div className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl p-6 md:p-8 text-white shadow-xl animate-fade-in-up">
      <h3 className="text-2xl font-bold mb-6">5-Day Forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {dailyForecasts.map((day) => (
          <div key={day.dt} className="bg-white/20 dark:bg-gray-700/30 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm hover:bg-white/30 hover:scale-105 transition-all duration-300">
            <p className="font-semibold mb-2">{format(new Date(day.dt * 1000), 'EEE')}</p>
            <img 
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`} 
              alt={day.weather[0].description} 
              className="w-12 h-12 mb-2"
            />
            <p className="text-xl font-bold mb-1">{Math.round(day.main.temp)}°</p>
            <p className="text-xs opacity-80 capitalize text-center">{day.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
