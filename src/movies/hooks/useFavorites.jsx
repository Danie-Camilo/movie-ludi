import { useContext } from "react";
import { FavoritesContext } from "@/movies/context/FavoritesContext.jsx";

export const useFavorites = () => {
  return useContext(FavoritesContext);
};
