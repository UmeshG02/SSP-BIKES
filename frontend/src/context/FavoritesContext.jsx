import React, { createContext, useState, useContext, useEffect } from 'react';

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem('velocity_favorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (err) {
        localStorage.removeItem('velocity_favorites');
      }
    }
  }, []);

  const toggleFavorite = (bike) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav._id === bike._id);
      let updated;
      if (exists) {
        updated = prev.filter((fav) => fav._id !== bike._id);
      } else {
        updated = [...prev, bike];
      }
      localStorage.setItem('velocity_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorite = (bikeId) => {
    return favorites.some((fav) => fav._id === bikeId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
