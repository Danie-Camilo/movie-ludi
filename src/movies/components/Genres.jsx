import React, { useEffect, useRef } from "react";
import { FaStar, FaHeart } from "react-icons/fa";
import { useFavorites } from "@/movies/hooks/useFavorites.jsx";
import { useGenres } from "@/movies/hooks/useGenres";
import { useGenreMovies } from "@/movies/hooks/useGenreMovies.jsx";
import { useNavigate } from "react-router-dom";
import { GENRES } from "@/shared/components/genresList";

const Genres = () => {
  const {
    selectedGenre,
    setSelectedGenre,
    page,
    setPage,
    setTotalPages,
    resetPagination,
    isGenresVisible,
    setIsGenresVisible,
    nextPage,
    prevPage,
  } = useGenres();

  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const { movies, loading } = useGenreMovies({
    selectedGenre,
    page,
    setTotalPages,
  });

  const genresSectionRef = useRef(null);

  useEffect(() => {
    setPage(1);
  }, [selectedGenre, setPage]);

  useEffect(() => {
    const node = genresSectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsGenresVisible(entry.isIntersecting);
        });
      },
      {
        root: null,
        threshold: 0.05,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [setIsGenresVisible]);

  return (
    <section
      ref={genresSectionRef}
      className="px-4 py-8 bg-[#032541]"
      id="genres-section"
    >
      <h1 className="text-4xl font-bold mb-4 pl-2 text-white">Genres</h1>

      <div className="mb-6">
        <div className="flex space-x-3 overflow-x-auto scrollbar-hide py-2 px-2">
          {Object.entries(GENRES).map(([id, name]) => (
            <button
              key={id}
              onClick={() => {
                if (Number(id) !== Number(selectedGenre)) {
                  setSelectedGenre(Number(id));
                  resetPagination();
                }
              }}
              className={`px-4 py-2 rounded-md border transition-all duration-200 whitespace-nowrap
                ${
                  Number(id) === Number(selectedGenre)
                    ? "bg-green-500 text-black border-green-400"
                    : "border-green-400 text-green-400 hover:bg-green-400 hover:text-black"
                }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-full text-white">
          Cargando...
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 px-2">
          {movies.length === 0 ? (
            <p className="text-white">No movies found .</p>
          ) : (
            movies.map((movie) => (
              <div
                key={movie.id}
                className="relative group rounded-lg overflow-hidden shadow-lg border-2 border-transparent hover:border-green-400 transition-all duration-300"
                onClick={() => navigate(`/pelicula/${movie.id}`)}
              >
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
                      : "/path/to/placeholder.png"
                  }
                  alt={movie.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-center mb-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite({
                          id: movie.id,
                          title: movie.title,
                          poster_path: movie.poster_path,
                          overview: movie.overview,
                          release_date: movie.release_date,
                          vote_average: movie.vote_average,
                          genre_ids: movie.genre_ids,
                        });
                      }}
                      className="absolute top-2 right-2 z-10 bg-black/50 p-2 rounded-full hover:bg-black/70 transition-colors"
                    >
                      <FaHeart
                        className={`text-xl ${
                          isFavorite(movie.id) ? "text-green-400" : "text-white"
                        }`}
                      />
                    </button>
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="text-white font-medium text-sm">
                      {movie.vote_average?.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                    {movie.title}
                  </h3>

                  <span className="text-gray-300 text-xs">
                    {movie.release_date?.slice(0, 4)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
};

export default Genres;
