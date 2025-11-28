import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FavoritesProvider } from "@/movies/context/FavoritesContext";
import { GenresProvider } from "@/movies/context/GenresContexts";
import { SearchProvider } from "@/movies/context/SearchContext";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <GenresProvider>
          <FavoritesProvider>
            <SearchProvider>
              <App />
            </SearchProvider>
          </FavoritesProvider>
        </GenresProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
