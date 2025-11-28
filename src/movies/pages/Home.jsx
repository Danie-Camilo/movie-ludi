import React, { useRef } from "react";
import { Hero } from "@/movies/components/Hero.jsx";
import { Navbar } from "@/movies/components/Navbar";
import { Upcoming } from "@/movies/components/Upcoming.jsx";
import TanBar from "@/movies/components/TanBar.jsx";
import Genres from "@/movies/components/Genres.jsx";
import { GenresProvider } from "@/movies/context/GenresContexts";
import { NewReleases } from "@/movies/components/NewReleases.jsx";
import { Footer } from "@/movies/components/Footer.jsx";

function Home({ user, setUser }) {
  const footerRef = useRef(null);

  return (
    <GenresProvider>
      <div className="relative min-h-screen">
        <Navbar setUser={setUser} />
        <Hero />
        <Upcoming />
        <NewReleases />
        <Genres />
        <Footer ref={footerRef} />
        <TanBar footerRef={footerRef} />
      </div>
    </GenresProvider>
  );
}

export default Home;
