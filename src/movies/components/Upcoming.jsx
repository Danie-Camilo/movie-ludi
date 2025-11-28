import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaHeart, FaStar } from "react-icons/fa";
import { useFavorites } from "@/movies/hooks/useFavorites.jsx";
import { useNavigate } from "react-router-dom";
import { GENRES } from "@/shared/components/genresList";
import { useUpcomingMovies } from "@/movies/hooks/useUpcomingMovies.jsx";

export const Upcoming = () => {
  const { data: upcoming = [], isLoading, error } = useUpcomingMovies();
  const sliderRef = useRef(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const scroll = (direction) => {
    const container = sliderRef.current;
    const scrollAmount = 300;

    if (!container) return;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (isLoading) return null;
  if (error) return null;

  return (
    <section className="px-2 py-8 bg-[#032541]  ">
      <h1 className="upcoming-title ">Upcoming</h1>

      <div className="relative h-auto">
        <button
          onClick={() => scroll("left")}
          className="
            absolute left-6 top-1/2 -translate-y-1/2 z-20
            flex items-center justify-center
            w-10 h-16
            bg-gradient-to-r from-[#032541] via-[#032541]/80 to-transparent
            rounded-r-2xl
          "
        >
          <FaChevronLeft
            size={18}
            className="text-[#1ce783] drop-shadow-[0_0_6px_rgba(28,231,131,1)]"
          />
        </button>

        <div className="bg-[#021B2F] rounded-2xl border border-[#0f2f4a] shadow-[0_0_20px_rgba(255,255,255,0.14)] mx-4 py-8 px-5">
          <div
            ref={sliderRef}
            className="flex overflow-x-auto scrollbar-hide space-x-4 py-2 px-2"
          >
            {upcoming.map((movie) => (
              <div
                key={movie.id}
                className="flex-shrink-0 w-40 sm:w-48 lg:w-50 relative group"
                onClick={() => navigate(`/pelicula/${movie.id}`)}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg h-60  sm:h-72 border border-transparent group-hover:border-[#1ce783] transition-all duration-300">
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
                        : "/placeholder-movie.jpg"
                    }
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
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
                      className="absolute top-2 right-2 z-10 bg-black/60 p-2 rounded-full hover:bg-black/80 border border-white/10 transition-colors"
                    >
                      <FaHeart
                        className={`text-xl  ${
                          isFavorite(movie.id) ? "text-[#1ce783]" : "text-white"
                        }`}
                      />
                    </button>
                    <div className="flex items-center mb-2">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span className="text-white font-medium text-sm">
                        {movie.vote_average?.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                      {movie.title}
                    </h3>

                    <div className="flex items-center text-gray-300 text-xs">
                      <span>
                        {movie.genre_ids?.length > 0
                          ? GENRES[movie.genre_ids[0]]
                          : "Película"}
                      </span>
                      <span className="mx-2">•</span>
                      <span>
                        {movie.release_date
                          ? new Date(movie.release_date).getFullYear()
                          : "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => scroll("right")}
          className="
            absolute right-6 top-1/2 -translate-y-1/2 z-20
            flex items-center justify-center
            w-10 h-16
            bg-gradient-to-l from-[#032541] via-[#032541]/80 to-transparent
            rounded-l-2xl
          "
        >
          <FaChevronRight
            size={18}
            className="text-[#1ce783] drop-shadow-[0_0_6px_rgba(28,231,131,1)]"
          />
        </button>
      </div>
    </section>
  );
};

export default Upcoming;
