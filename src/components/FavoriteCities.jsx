import React, { useState, useEffect } from 'react';
import { Star, X, Plus } from 'lucide-react';

const FavoriteCities = ({ onCitySelect, currentCity }) => {
  const [favorites, setFavorites] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const [newCity, setNewCity] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('favoriteCities');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const saveFavorites = (cities) => {
    localStorage.setItem('favoriteCities', JSON.stringify(cities));
    setFavorites(cities);
  };

  const addFavorite = () => {
    if (newCity.trim() && !favorites.includes(newCity.trim())) {
      const updated = [...favorites, newCity.trim()];
      saveFavorites(updated);
      setNewCity('');
      setShowInput(false);
    }
  };

  const removeFavorite = (city) => {
    const updated = favorites.filter(f => f !== city);
    saveFavorites(updated);
  };

  const toggleCurrentCity = () => {
    if (currentCity) {
      if (favorites.includes(currentCity)) {
        removeFavorite(currentCity);
      } else {
        const updated = [...favorites, currentCity];
        saveFavorites(updated);
      }
    }
  };

  return (
    <div className="bg-white/30 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl p-6 text-white shadow-xl mb-8 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5" />
          <h3 className="text-xl font-bold">Favorite Cities</h3>
        </div>
        <button
          onClick={toggleCurrentCity}
          className={`p-2 rounded-full transition-all ${
            currentCity && favorites.includes(currentCity)
              ? 'bg-yellow-500 text-white'
              : 'bg-white/20 hover:bg-white/30'
          }`}
          title={currentCity && favorites.includes(currentCity) ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Star className={`w-4 h-4 ${currentCity && favorites.includes(currentCity) ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {favorites.map((city) => (
          <button
            key={city}
            onClick={() => onCitySelect(city)}
            className="group bg-white/20 dark:bg-gray-700/30 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/30 transition-all backdrop-blur-sm"
          >
            <span>{city}</span>
            <X
              className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => {
                e.stopPropagation();
                removeFavorite(city);
              }}
            />
          </button>
        ))}

        {showInput ? (
          <div className="flex items-center gap-2 bg-white/20 dark:bg-gray-700/30 px-3 py-1 rounded-full backdrop-blur-sm">
            <input
              type="text"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addFavorite()}
              placeholder="City name"
              className="bg-transparent border-none outline-none text-white placeholder-gray-300 w-32 text-sm"
              autoFocus
            />
            <button onClick={addFavorite} className="text-green-400 hover:text-green-300">
              <Plus className="w-4 h-4" />
            </button>
            <button onClick={() => setShowInput(false)} className="text-red-400 hover:text-red-300">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowInput(true)}
            className="bg-white/20 dark:bg-gray-700/30 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/30 transition-all backdrop-blur-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add City</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default FavoriteCities;
