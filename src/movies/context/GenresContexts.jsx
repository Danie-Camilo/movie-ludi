import React, { createContext, useState, useCallback } from "react";

export const GenresContext = createContext();

export const GenresProvider = ({ children }) => {
  const [selectedGenre, setSelectedGenre] = useState(0); // 0 = All
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isGenresVisible, setIsGenresVisible] = useState(false);

  const nextPage = useCallback(() => {
    setPage((p) => p + 1);
  }, []);

  const prevPage = useCallback(() => {
    setPage((p) => (p > 1 ? p - 1 : p));
  }, []);

  const resetPagination = useCallback(() => {
    setPage(1);
    setTotalPages(1);
  }, []);

  return (
    <GenresContext.Provider
      value={{
        selectedGenre,
        setSelectedGenre,
        page,
        setPage,
        nextPage,
        prevPage,
        totalPages,
        setTotalPages,
        resetPagination,
        isGenresVisible,
        setIsGenresVisible,
      }}
    >
      {children}
    </GenresContext.Provider>
  );
};
