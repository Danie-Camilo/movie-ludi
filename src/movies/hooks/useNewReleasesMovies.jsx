import { useQuery } from "@tanstack/react-query";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const fetchNewReleases = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=en-US`
  );
  const data = await res.json();
  return data.results || [];
};

export const useNewReleasesMovies = () => {
  return useQuery({
    queryKey: ["newReleases"],
    queryFn: fetchNewReleases,
    staleTime: 1000 * 60 * 5,
  });
};
