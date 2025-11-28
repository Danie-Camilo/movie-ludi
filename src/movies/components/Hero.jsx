import { useState } from "react";
import { AiFillStar } from "react-icons/ai";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import { GENRES } from "@/shared/components/genresList";
import { useHeroTrailers } from "@/movies/hooks/useHeroTrailers.jsx";

export const Hero = () => {
  const { trailers, current, isLoading, error } = useHeroTrailers();

  const [isMuted, setIsMuted] = useState(false);

  if (isLoading) {
    return (
      <section className="hero bg-black text-white w-full h-[80vh] flex items-center justify-center">
        <p className="text-lg">Cargando trailers...</p>
      </section>
    );
  }

  if (error) {
    console.error(error);
  }

  if (!current?.trailerKey) {
    return <div className="w-full h-[80vh] bg-black"></div>;
  }
  return (
    <section className="hero bg-black text-white relative w-full h-[80vh] overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <div className="relative w-full h-full overflow-hidden">
          <div className="absolute inset-0 w-full h-full flex items-center justify-center">
            <iframe
              className="min-w-full min-h-full w-auto h-auto absolute"
              src={`https://www.youtube.com/embed/${current.trailerKey}
                ?autoplay=1
                &controls=0
                &modestbranding=1
                &showinfo=0
                &rel=0
                &playsinline=1
                &autohide=1
                &cc_load_policy=0
                &fs=0
                &iv_load_policy=3
                &disablekb=1
                &mute=${isMuted ? 1 : 0}
              `.replace(/\s+/g, "")}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={current.title}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                minWidth: "100%",
                minHeight: "100%",
                width: "auto",
                height: "auto",
                aspectRatio: "16/9",
              }}
            ></iframe>
          </div>
        </div>

        <div className="trailer-overlay"></div>

        <button
          onClick={() => setIsMuted((prev) => !prev)}
          className="absolute bottom-20 right-4 z-20 bg-black bg-opacity-50 text-white p-2 rounded-full text-2xl hover:bg-opacity-70 transition-all"
          aria-label={isMuted ? "Activar sonido" : "Silenciar"}
        >
          {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
        </button>

        <div
          className="hero-info pl-8 absolute bottom-0 left-0 w-full z-10"
          style={{ bottom: "10%" }}
        >
          <p className="flex items-center gap-1 text-yellow-400 text-xl">
            <AiFillStar /> {current.vote_average}
          </p>

          <h2 className="text-5xl font-bold mt-1">{current.title}</h2>

          <h3 className="text-green-400 text-lg mt-1 font-bold">
            {current.genre_ids
              ?.map((id) => GENRES[id])
              .filter(Boolean)
              .join(", ")}
          </h3>
        </div>

        <div className="trailer-overlay"></div>
      </div>
    </section>
  );
};
