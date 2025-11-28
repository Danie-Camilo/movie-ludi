import { useQuery } from "@tanstack/react-query";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const fetchMovieDetails = async (id) => {
  const [movieRes, creditsRes] = await Promise.all([
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
    ),
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`
    ),
  ]);

  const movieData = await movieRes.json();
  const creditsData = await creditsRes.json();

  return { movie: movieData, credits: creditsData };
};

export const useMovieDetail = (id) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["movieDetail", id],
    queryFn: () => fetchMovieDetails(id),
    enabled: !!id, 
  });

  return {
    movie: data?.movie ?? null,
    credits: data?.credits ?? null,
    loading: isLoading,
    error,
  };
};
