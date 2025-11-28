import { useSearch } from "@/movies/hooks/useSearch.jsx";
import { Link } from "react-router-dom";

const SearchResults = () => {
  const { searchResults } = useSearch();

  return (
    <div className="min-h-screen bg-[#032541] text-white p-6 pt-24">
      <h1 className="text-2xl font-bold mb-6">Resultados de búsqueda</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {searchResults.map((movie) => (
          <Link to={`/peliculas/${movie.id}`} key={movie.id} className="group">
            <div className="relative overflow-hidden rounded-lg h-80">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "/placeholder-movie.jpg"
                }
                alt={movie.title}
                className="w-full h-full object-cover group-hover:opacity-75 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div>
                  <h3 className="text-white font-semibold">{movie.title}</h3>
                  <p className="text-sm text-gray-300">
                    {movie.release_date
                      ? new Date(movie.release_date).getFullYear()
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
