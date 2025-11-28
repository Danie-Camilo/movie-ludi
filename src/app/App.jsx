import Login from "@/feactures/auth/pages/Login.jsx";
import Home from "@/movies/pages/Home.jsx";
import Favorite from "@/movies/pages/Favorite.jsx";
import SearchResults from "@/movies/components/SearchResults.jsx";
import TanBar from "@/movies/components/TanBar.jsx";
import MovieDetail from "@/movies/pages/MovieDetail.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import { users } from "@/data/users.jsx";
import { useAuth } from "@/feactures/auth/hooks/useAuth.jsx";

function App() {
  const { user, error, login, setUser, logout } = useAuth(users);

  if (!user) {
    return <Login login={login} error={error} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Routes>
        <Route path="/" element={<Home user={user} setUser={setUser} />} />

        <Route
          path="/favoritos"
          element={<Favorite user={user} setUser={setUser} />}
        />

        <Route
          path="/pelicula/:id"
          element={<MovieDetail setUser={setUser} />}
        />

        <Route
          path="/search-results"
          element={
            <>
              <SearchResults />
              <TanBar />
            </>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
