import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import SearchBar from "@/movies/components/SearchBar";
import LogOut from "@/feactures/auth/components/LogOut";

export const Navbar = ({ setUser }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative bg-[#032541] flex items-center justify-between backdrop-blur-[3px] text-white px-8 py-3 z-50">
      <Link to="/" className="flex items-center">
        <img src={logo} alt="Logo" className="h-8" />
      </Link>

      <div className="hidden md:block w-1/2">
        <SearchBar />
      </div>

      <div className="hidden md:block">
        <LogOut logout={() => setUser(null)} />
      </div>

      <button
        className="block md:hidden text-green-400 cursor-pointer"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
      >
        {open ? <FaTimes size={22} /> : <FaBars size={22} />}
      </button>

      {open && (
        <div className="absolute top-13 left-0 right-0 bg-[#021B2F] flex flex-col items-center py-6 gap-4 md:hidden z-40">
          <div className="w-4/5">
            <SearchBar
              onSearch={() => setOpen(false)}
              className="w-full"
              mobile
            />
          </div>
          <button
            onClick={() => {
              setUser(null);
              setOpen(false);
            }}
            className="bg-green-400 text-black font-semibold px-6 py-2 rounded-md hover:bg-green-300 transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
