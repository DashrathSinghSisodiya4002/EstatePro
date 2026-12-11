import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("estateFavorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  const toggleFavorite = (property) => {
    setFavorites((previous) => {
      const exists = previous.some((item) => item.id === property.id);

      const updatedFavorites = exists
        ? previous.filter((item) => item.id !== property.id)
        : [...previous, property];

      localStorage.setItem(
        "estateFavorites",
        JSON.stringify(updatedFavorites)
      );

      return updatedFavorites;
    });
  };

  const isFavorite = (id) =>
    favorites.some((property) => property.id === id);

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}