import React, { useRef, useState } from "react";
import { FaHeart, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Navbar } from "@/movies/components/Navbar";
import { Footer } from "@/movies/components/Footer";
import { useFavorites } from "@/movies/hooks/useFavorites.jsx";
import { GENRES } from "@/shared/components/genresList";
import { useNavigate } from "react-router-dom"; 
import TanBar from "@/movies/components/TanBar";

const Favorite = ({ setUser }) => {
  const { favorites, removeFromFavorites } = useFavorites();
  const footerRef = useRef(null);
  const sliderRef = useRef(null);
  const navigate = useNavigate();
  const [selectedGenre, setSelectedGenre] = useState(0);

  const scroll = (direction) => {
    const container = sliderRef.current;
    if (!container) return;

    const scrollAmount = 300;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const filteredFavorites =
    Number(selectedGenre) === 0
      ? favorites
      : favorites.filter(
          (movie) =>
            Array.isArray(movie.genre_ids) &&
            movie.genre_ids.includes(Number(selectedGenre))
        );

  return (
    <>
      <div className="relative min-h-screen bg-[#032541] text-white">
        <Navbar setUser={setUser} />

        <main className="p-4 pb-20 relative z-10">
          <h1 className="upcoming-title">Favorite movies</h1>

          {favorites.length === 0 ? (
            <div className="bg-[#032541] p-6 rounded-lg text-center mt-4">
              <p className="text-gray-300 font-bold">
                You don't have any favorite movies yet.
              </p>
            </div>
          ) : (
            <>
     

              {filteredFavorites.length === 0 ? (
                <div className="bg-[#021B2F] rounded-2xl border border-[#0f2f4a] mx-4 py-8 px-5 text-center text-gray-300">
                  No favorite movies found for this genre.
                </div>
              ) : (
                <div className="relative h-auto mt-2">
               
                  <button
                    onClick={() => scroll("left")}
                    className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-16 bg-gradient-to-r from-[#032541] via-[#032541]/80 to-transparent rounded-r-2xl"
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
                      {filteredFavorites.map((movie) => (
                        <div
                          key={movie.id}
                          className="flex-shrink-0 w-40 sm:w-48 lg:w-50 relative group cursor-pointer"
                          onClick={() => navigate(`/pelicula/${movie.id}`)} 
                        >
                          <div className="relative overflow-hidden rounded-2xl shadow-lg h-60 sm:h-72 border border-transparent group-hover:border-[#1ce783] transition-all duration-300">
                         
                            <button
                              onClick={(e) => {
                                e.stopPropagation(); 
                                removeFromFavorites(movie.id);
                              }}
                              className="absolute top-2 right-2 z-10 bg-black/60 p-2 rounded-full hover:bg-black/80 border border-white/10 transition-colors"
                              aria-label="Eliminar de favoritos"
                            >
                              <FaHeart className="text-xl text-[#1ce783]" />
                            </button>

                       
                            <img
                              src={
                                movie.poster_path
                                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                  : "/placeholder-movie.jpg"
                              }
                              alt={movie.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />

                         
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                              <div className="flex items-center mb-2">
                                <FaStar className="text-yellow-400 mr-1" />
                                <span className="text-white font-medium text-sm">
                                  {movie.vote_average?.toFixed(1) || "N/A"}
                                </span>
                              </div>

                              <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                                {movie.title}
                              </h3>

                              <div className="flex items-center text-gray-300 text-xs">
                                <span>
                                  {movie.genre_ids?.[0]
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
                    className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-16 bg-gradient-to-l from-[#032541] via-[#032541]/80 to-transparent rounded-l-2xl"
                  >
                    <FaChevronRight
                      size={18}
                      className="text-[#1ce783] drop-shadow-[0_0_6px_rgba(28,231,131,1)]"
                    />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
        <TanBar footerRef={footerRef} />
      </div>
      <Footer ref={footerRef} />
    </>
  );
};

export default Favorite;
