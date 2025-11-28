import { useState } from "react";
export function useAuth(users) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [error, setError] = useState("");

  const login = ({ email, password }) => {
    if (!email || !password) {
      setError("incompletos");
      return false;
    }

    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      setError("");
      return true;
    } else {
      setError("incorrectos");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return {
    user,
    error,
    login,
    logout,
    setUser,
  };
}
