import React, { useState } from "react";
import logo from "@/assets/logo.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login({ login, error }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    login({ email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#032541]">
      <form
        className="flex flex-col items-center gap-7 max-w-100 p-3"
        onSubmit={handleSubmit}
      >
        <img src={logo} alt="Logo" className="w-25" />

        <div className="w-full">
          <label className="text-[#5bd163] text-xs sm:text-base font-semibold mb-2 p-1">
            Email
          </label>
          <input
            className="w-full p-2 border-2 border-green-400 text-white placeholder-gray-400 focus:outline-none rounded-md"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="w-full relative">
          <label className="text-[#5bd163] text-sm font-semibold mb-2 p-1">
            Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            className="w-full p-2 border-2 border-[#5bd163] text-white placeholder-gray-400 focus:outline-none rounded-md"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-14 transform -translate-y-1/2 text-gray-400"
          >
            {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
          </button>
        </div>

        <div className="w-full p-2 bg-green-400 text-black focus:outline-none rounded-md text-center">
          <button type="submit" className="w-full text-center font-semibold">
            Login
          </button>
        </div>

        {error === "incorrectos" && (
          <p className="text-red-500 font-semibold text-sm">
            Datos incorrectos
          </p>
        )}

        {error === "incompletos" && (
          <p className="text-yellow-500 font-semibold text-sm">
            Datos incompletos
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
