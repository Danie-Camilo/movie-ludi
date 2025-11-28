import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const fetchHeroTrailers = async () => {
  const resMovies = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US`
  );
  const moviesData = await resMovies.json();

  const movies = (moviesData.results || []).slice(0, 5);
  const trailersArr = [];

  for (const movie of movies) {
    try {
      const resVideo = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}&language=en-US`
      );
      const videoData = await resVideo.json();

      const trailer = (videoData.results || []).find(
        (vid) => vid.type === "Trailer" && vid.site === "YouTube"
      );

      if (trailer) {
        trailersArr.push({
          ...movie,
          trailerKey: trailer.key,
        });
      }

      if (trailersArr.length >= 5) break;
    } catch (error) {
      console.error(`Error al cargar el trailer para ${movie.title}:`, error);
    }
  }

  return trailersArr;
};

export const useHeroTrailers = () => {
  const {
    data: trailers = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["heroTrailers"],
    queryFn: fetchHeroTrailers,
    staleTime: 1000 * 60 * 5,
  });

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (trailers.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % trailers.length);
    }, 90000);

    return () => clearInterval(interval);
  }, [trailers]);

  useEffect(() => {
    if (trailers.length > 0 && !trailers[index]?.trailerKey) {
      const timer = setTimeout(() => {
        setIndex((prev) => (prev + 1) % trailers.length);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [index, trailers]);

  const current = trailers[index];

  return {
    trailers,
    index,
    current,
    isLoading,
    error,
  };
};
