import { useContext } from "react";
import { GenresContext } from "@/movies/context/GenresContexts.jsx";

export const useGenres = () => {
  const ctx = useContext(GenresContext);
  if (!ctx) {
    throw new Error("useGenres must be used within a GenresProvider");
  }
  return ctx;
};
