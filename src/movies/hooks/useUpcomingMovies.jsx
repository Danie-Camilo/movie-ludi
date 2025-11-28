import { useQuery } from "@tanstack/react-query";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const fetchUpcomingMovies = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US`
  );

  const data = await res.json();

  return data.results || [];
};

export const useUpcomingMovies = () => {
  return useQuery({
    queryKey: ["upcoming"],
    queryFn: fetchUpcomingMovies,
    staleTime: 1000 * 60 * 5, 
  });
};
