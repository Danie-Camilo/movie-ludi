import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "@/movies/hooks/useSearch.jsx";
import { useQuery, useMutation } from "@tanstack/react-query";


const API_KEY = import.meta.env.VITE_TMDB_KEY;

export const useMovieSearchBar = () => {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const { setSearchResults } = useSearch();


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  
  useEffect(() => {
    if (!query.trim()) {
      setDebouncedQuery("");
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);


  const {
    data: suggestionsData,
    isLoading: isLoadingSuggestions,
    isError: isErrorSuggestions,
  } = useQuery({
    queryKey: ["movie-suggestions", debouncedQuery],
    queryFn: async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(
          debouncedQuery
        )}&page=1`
      );
      const data = await response.json();
      return data.results || [];
    },
    enabled: !!debouncedQuery.trim(), 
  });

 
  const suggestions = (suggestionsData || []).slice(0, 5);


  const searchMoviesMutation = useMutation({
    mutationFn: async (searchText) => {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(
          searchText
        )}&page=1`
      );
      const data = await response.json();
      return data.results || [];
    },
    onSuccess: (results) => {
      setSearchResults(results); 
      setShowSuggestions(false);
      navigate("/search-results");
    },
    onError: (error) => {
      console.error("Error al buscar películas:", error);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    searchMoviesMutation.mutate(trimmed);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setShowSuggestions(value.length > 0);
  };

  const handleInputFocus = () => {
    if (query.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleSuggestionClick = (movie) => {
    setQuery(movie.title);
    setShowSuggestions(false);
    navigate(`/pelicula/${movie.id}`);
  };

  return {
    query,
    suggestions,
    showSuggestions,
    searchRef,
    handleSubmit,
    handleInputChange,
    handleInputFocus,
    handleSuggestionClick,
    isLoadingSuggestions,
    isErrorSuggestions,
    isSearching: searchMoviesMutation.isLoading,
  };
};
