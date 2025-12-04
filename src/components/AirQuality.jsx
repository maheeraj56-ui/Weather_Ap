import React from 'react';
import { Wind } from 'lucide-react';

const AirQuality = ({ data }) => {
  if (!data) return null;

  const getAQILevel = (aqi) => {
    const levels = {
      1: { label: 'Good', color: 'bg-green-500', description: 'Air quality is satisfactory' },
      2: { label: 'Fair', color: 'bg-yellow-500', description: 'Air quality is acceptable' },
      3: { label: 'Moderate', color: 'bg-orange-500', description: 'Sensitive groups may experience effects' },
      4: { label: 'Poor', color: 'bg-red-500', description: 'Everyone may begin to experience effects' },
      5: { label: 'Very Poor', color: 'bg-purple-700', description: 'Health warnings of emergency conditions' }
    };
    return levels[aqi] || levels[1];
  };

  const aqiInfo = getAQILevel(data.list[0].main.aqi);
  const components = data.list[0].components;

  return (
    <div className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl p-6 md:p-8 text-white shadow-xl mb-8 animate-fade-in-up">
      <div className="flex items-center gap-2 mb-6">
        <Wind className="w-6 h-6" />
        <h3 className="text-2xl font-bold">Air Quality Index</h3>
      </div>
      
      <div className="flex items-center gap-4 mb-6">
        <div className={`${aqiInfo.color} w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg`}>
          {data.list[0].main.aqi}
        </div>
        <div>
          <p className="text-2xl font-bold">{aqiInfo.label}</p>
          <p className="text-sm opacity-80">{aqiInfo.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/20 dark:bg-gray-700/30 p-3 rounded-xl backdrop-blur-sm">
          <p className="text-xs opacity-80 mb-1">PM2.5</p>
          <p className="text-lg font-bold">{components.pm2_5?.toFixed(1) || 'N/A'}</p>
        </div>
        <div className="bg-white/20 dark:bg-gray-700/30 p-3 rounded-xl backdrop-blur-sm">
          <p className="text-xs opacity-80 mb-1">PM10</p>
          <p className="text-lg font-bold">{components.pm10?.toFixed(1) || 'N/A'}</p>
        </div>
        <div className="bg-white/20 dark:bg-gray-700/30 p-3 rounded-xl backdrop-blur-sm">
          <p className="text-xs opacity-80 mb-1">O₃</p>
          <p className="text-lg font-bold">{components.o3?.toFixed(1) || 'N/A'}</p>
        </div>
        <div className="bg-white/20 dark:bg-gray-700/30 p-3 rounded-xl backdrop-blur-sm">
          <p className="text-xs opacity-80 mb-1">NO₂</p>
          <p className="text-lg font-bold">{components.no2?.toFixed(1) || 'N/A'}</p>
        </div>
      </div>
    </div>
  );
};

export default AirQuality;
