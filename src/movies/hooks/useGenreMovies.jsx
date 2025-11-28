import { useQuery } from "@tanstack/react-query";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

export const useGenreMovies = ({ selectedGenre, page, setTotalPages }) => {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["genre-movies", { selectedGenre, page }],
    queryFn: async () => {
      const base = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=en-US&page=${page}`;
      const url =
        Number(selectedGenre) === 0
          ? base
          : `${base}&with_genres=${selectedGenre}`;

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Error al cargar películas por género");
      }

      const data = await res.json();
      return data;
    },
    enabled: page > 0,
    keepPreviousData: true,
    onSuccess: (data) => {
      setTotalPages(data.total_pages || 1);
    },
  });

  const movies = data?.results || [];
  const loading = isLoading || isFetching;

  return {
    movies,
    loading,
    isError,
    error,
  };
};
