import React, { useRef } from "react";
import {
  FaArrowLeft,
  FaHeart,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useFavorites } from "@/movies/hooks/useFavorites.jsx";
import { Footer } from "@/movies/components/Footer";
import TanBar from "@/movies/components/TanBar";
import { useMovieDetail } from "@/movies/hooks/useMovieDetail.jsx";
import { Navbar } from "@/movies/components/Navbar";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p"; 

const MovieDetail = ({ setUser }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const { movie, credits, loading, error } = useMovieDetail(id);

  const castSliderRef = useRef(null);
  const footerRef = useRef(null);

  const scrollCast = (direction) => {
    const container = castSliderRef.current;
    if (!container) return;

    const scrollAmount = 300;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (error) return null;

  if (loading) return null;

  if (!movie) {
    return (
      <>
        <div className="min-h-screen bg-[#032541] text-white flex items-center justify-center">
          <Navbar setUser={setUser} />
          <p className="text-lg">No se encontró la película.</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="relative min-h-screen bg-[#032541] text-white">
        <Navbar setUser={setUser} />

        <section className="relative w-full h-full sm:h-[320px] md:h-[420px] lg:h-[600px]">
      
          {movie.backdrop_path || movie.poster_path ? (
            <img
              src={`${IMAGE_BASE_URL}/w1280${
                movie.backdrop_path || movie.poster_path
              }`}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#021826] to-[#063454]" />
          )}

     
          <div className="absolute inset-0 bg-gradient-to-t from-[#032541] via-[#032541]/60 to-transparent" />

      
          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className="max-w-6xl mx-auto px-4 pb-6 space-y-4">
            
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div className="space-y-2">
                
                  <div className="flex items-center gap-2 bg-black/60 w-fit px-4 py-1 rounded-full">
                    <FaStar className="text-yellow-400" />
                    <span className="font-semibold">
                      {movie.vote_average
                        ? movie.vote_average.toFixed(1)
                        : "N/A"}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                    {movie.title}
                  </h1>

                  {movie.tagline && (
                    <p className="text-sm text-green-400 font-bold mt-1">
                      {movie.tagline}
                    </p>
                  )}
                </div>

  
              </div>

              <div className="flex flex-wrap gap-2">
                {movie.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-[#01b4e4] text-white rounded-full text-xs sm:text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
                {movie.runtime && (
                  <span className="px-3 py-1 bg-black/50 text-white rounded-full text-xs sm:text-sm">
                    {movie.runtime} min
                  </span>
                )}
                {movie.release_date && (
                  <span className="px-3 py-1 bg-black/50 text-white rounded-full text-xs sm:text-sm">
                    {movie.release_date.substring(0, 4)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

       
        <main className="max-w-6xl mx-auto px-4 pt-8 pb-20 space-y-10 relative z-10">
       
          <section>
            <h2 className="text-2xl font-semibold mb-3">Synopsis</h2>
            <p className="text-gray-300 leading-relaxed">
              {movie.overview || "No hay sinopsis disponible."}
            </p>
          </section>

   
          {credits?.cast?.length > 0 && (
            <section>
              <h2 className="text-2xl font-semibold mb-4">Cast</h2>

              <div className="relative h-auto">
         
                <button
                  onClick={() => scrollCast("left")}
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

           
                <div className="bg-[#021B2F] rounded-2xl border border-[#0f2f4a] shadow-[0_0_20px_rgba(255,255,255,0.14)] mx-4 py-5 px-4">
                  <div
                    ref={castSliderRef}
                    className="flex overflow-x-auto scrollbar-hide space-x-4 py-2 px-1"
                  >
                    {credits.cast.slice(0, 12).map((person) => (
                      <div
                        key={person.id}
                        className="flex-shrink-0 w-24 sm:w-28 text-center group"
                      >
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-md overflow-hidden mb-2 mx-auto border border-white/10 bg-gray-800 transition-transform duration-300 group-hover:scale-105">
                          {person.profile_path ? (
                            <img
                              src={`${IMAGE_BASE_URL}/w185${person.profile_path}`}
                              alt={person.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                              <span className="text-3xl">👤</span>
                            </div>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-medium line-clamp-2">
                          {person.name}
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-400 line-clamp-2">
                          {person.character}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => scrollCast("right")}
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
          )}

      
          {movie.production_companies?.length > 0 && (
            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Production companies
              </h2>
              <div className="flex flex-wrap gap-4">
                {movie.production_companies
                  .filter((company) => company.logo_path || company.name)
                  .map((company) => (
                    <div
                      key={company.id}
                      className="bg-[#134A76] border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3 min-w-[150px]"
                    >
                      {company.logo_path ? (
                        <img
                          src={`${IMAGE_BASE_URL}/w185${company.logo_path}`}
                          alt={company.name}
                          className="h-10 object-contain max-w-[120px]"
                        />
                      ) : (
                        <div className="h-10 flex items-center">
                          <span className="text-sm font-medium">
                            {company.name}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </section>
          )}
        </main>

      
        <TanBar footerRef={footerRef} />
      </div>

 
      <Footer ref={footerRef} />
    </>
  );
};

export default MovieDetail;
