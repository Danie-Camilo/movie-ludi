import React from "react";
import { IoSearchSharp } from "react-icons/io5";
import { useMovieSearchBar } from "@/movies/hooks/useMovieSearchBar.jsx";

const SearchBar = () => {
  const {
    query,
    suggestions,
    showSuggestions,
    searchRef,
    handleSubmit,
    handleInputChange,
    handleInputFocus,
    handleSuggestionClick,
  } = useMovieSearchBar();

  return (
    <form onSubmit={handleSubmit} className="relative w-full " ref={searchRef}>
      <div
        className={`flex items-center bg-[#021B2F] rounded-2xl p-2 w-full border ${
          showSuggestions ? "border-green-400" : "border-[#12456F]"
        } hover:border-green-400 transition-colors`}
      >
        <button type="submit" className="text-green-400 mr-2">
          <IoSearchSharp size={18} />
        </button>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder="search movie..."
          className="w-full bg-transparent text-white outline-none placeholder-gray-400"
        />
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-[#021B2F] border border-green-400 rounded-lg shadow-lg max-h-80 overflow-y-auto">
          {suggestions.map((movie) => (
            <div
              key={movie.id}
              className="flex items-center p-3 hover:bg-[#032541] transition-colors border-b border-gray-700 last:border-b-0 cursor-pointer"
              onClick={() => handleSuggestionClick(movie)}
            >
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                    : "/placeholder-movie.jpg"
                }
                alt={movie.title}
                className="w-10 h-14 object-cover rounded mr-3"
              />
              <div>
                <p className="text-white font-medium">{movie.title}</p>
                {movie.release_date && (
                  <p className="text-xs text-gray-400">
                    {new Date(movie.release_date).getFullYear()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </form>
  );
};

export default SearchBar;
