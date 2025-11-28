import { useContext } from "react";
import { SearchContext } from "@/movies/context/SearchContext.jsx";

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch debe usarse dentro de un SearchProvider");
  }
  return context;
};
