import React, { useEffect, useState } from "react";
import {
  FaHome,
  FaHeart,
  FaChevronLeft,
  FaChevronRight,
  FaSearch,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { useGenres } from "@/movies/hooks/useGenres.jsx";

export const TanBar = ({ footerRef }) => {
  const location = useLocation();
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const genresContext = useGenres?.() || {};
  const { isGenresVisible, nextPage, prevPage } = genresContext;

  useEffect(() => {
    if (!footerRef?.current) return;

    const target = footerRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  });

  if (isFooterVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 flex justify-center z-50 transition-transform duration-300">
      <div
        className="bg-[#134B77]/40 backdrop-blur-md
                     w-[360px] h-14 rounded-2xl shadow-lg border border-white/10
                     flex items-center justify-around relative"
      >
        <Link
          to="/"
          className={`group flex items-center gap-2 transition-all ${
            location.pathname === "/" ? "text-green-400" : "text-white"
          }`}
        >
          <FaHome
            size={22}
            className="transition-all duration-300 group-hover:scale-125 group-hover:text-green-400"
          />
          <span
            className="text-sm font-medium opacity-0 max-w-0 
                         group-hover:opacity-100 group-hover:max-w-[80px]
                         transition-all duration-300 overflow-hidden"
          >
            Home
          </span>
        </Link>

        <Link
          to="/favoritos"
          className={`group flex items-center gap-2 transition-all ${
            location.pathname === "/favoritos" ? "text-green-400" : "text-white"
          }`}
        >
          <FaHeart
            size={22}
            className="transition-all duration-300 group-hover:scale-125 group-hover:text-green-400 text-green-400"
          />
          <span
            className="text-sm font-medium opacity-0 max-w-0 
                         group-hover:opacity-100 group-hover:max-w-[100px]
                         transition-all duration-300 overflow-hidden"
          >
            Favoritos
          </span>
        </Link>

        {isGenresVisible && (
          <>
            <button
              onClick={prevPage}
              className="absolute left-1 top-10 -translate-y-1/2 p-2 rounded-full hover:bg-black/70 transition-colors text-green-400"
              title="Anterior"
              aria-label="Anterior"
            >
              <FaChevronLeft />
            </button>

            <button
              onClick={nextPage}
              className="absolute right-1 top-10 -translate-y-1/2  p-2 rounded-full hover:bg-black/70 transition-colors text-green-400"
              title="Siguiente"
              aria-label="Siguiente"
            >
              <FaChevronRight />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TanBar;
