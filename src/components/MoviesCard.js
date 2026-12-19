import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setSelectedMovieId } from "../utility/moviesSlice";
import { IMG_CDN_URL } from "../utility/constant";

const MoviesCard = ({ movie, poster_path }) => {
  const dispatch = useDispatch();
  const [imageError, setImageError] = useState(false);

  // Support both passing full movie object or just poster_path string
  const poster = movie?.poster_path || poster_path;
  const title = movie?.title || movie?.name || "Movie Poster";
  const movieId = movie?.id;

  const handleClick = () => {
    if (movieId) {
      dispatch(setSelectedMovieId(movieId));
    }
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleClick();
        }
      }}
      className="
        flex-shrink-0
        w-24 h-36
        sm:w-32 sm:h-48
        md:w-40 md:h-60
        lg:w-48 lg:h-72
        xl:w-56 xl:h-84
        rounded-md overflow-hidden
        border border-white/10
        bg-zinc-800
        cursor-pointer
        select-none
        transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]
        hover:scale-105 hover:shadow-xl hover:border-white/40 hover:z-10 hover:relative
        focus:outline-none focus:ring-2 focus:ring-red-500
      "
      title={title}
    >
      {poster && !imageError ? (
        <img
          src={IMG_CDN_URL + poster}
          alt={title}
          onError={() => setImageError(true)}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      ) : (
        /* Clean CineMind-style fallback poster for missing TMDB images */
        <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700">
          <span className="text-xl sm:text-2xl mb-1 opacity-70">🎬</span>
          <span className="text-[10px] sm:text-xs text-zinc-300 font-semibold line-clamp-3 leading-tight">
            {title}
          </span>
        </div>
      )}
    </div>
  );
};

export default MoviesCard;