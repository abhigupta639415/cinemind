import React from "react";
import { useDispatch } from "react-redux";
import { setSelectedMovieId } from "../utility/moviesSlice";

const VideoTitle = ({ id, title, overview, rating }) => {
  const dispatch = useDispatch();

  const handleOpenModal = () => {
    if (id) {
      dispatch(setSelectedMovieId(id));
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col justify-end pb-[10%] sm:pb-[8%] md:pb-[6%] px-4 sm:px-8 md:px-12 bg-gradient-to-t from-black via-black/40 to-transparent w-full z-10 pointer-events-none">
      {/* Rating badge if available */}
      {rating > 0 && (
        <div className="flex items-center gap-1 text-emerald-400 font-semibold text-xs sm:text-sm mb-1 sm:mb-2 drop-shadow">
          <span>★</span>
          <span>{rating.toFixed(1)}/10</span>
          <span className="text-zinc-300 text-[10px] sm:text-xs">TMDB Rating</span>
        </div>
      )}

      {/* Movie title — responsive font sizes */}
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 md:mb-3 text-white drop-shadow-lg leading-tight">
        {title}
      </h1>

      {/* Overview — limited width on larger screens, truncated on mobile */}
      <p className="text-xs sm:text-sm md:text-base text-gray-200 w-full sm:w-4/5 md:w-3/5 lg:w-1/2 mb-3 md:mb-4 line-clamp-3 md:line-clamp-none drop-shadow">
        {overview}
      </p>

      {/* Action buttons (pointer-events-auto so they can be clicked above iframe) */}
      <div className="flex flex-wrap gap-2 md:gap-3 pointer-events-auto">
        <button
          onClick={handleOpenModal}
          className="bg-red-600 px-4 py-2 md:px-6 md:py-3 rounded text-white text-sm md:text-base font-semibold hover:bg-red-700 transition-colors opacity-90 shadow-lg flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-red-400"
          title="Watch official trailer"
        >
          <span>▶️</span> Play Trailer
        </button>
        <button
          onClick={handleOpenModal}
          className="bg-zinc-700/80 backdrop-blur-sm px-4 py-2 md:px-6 md:py-3 rounded text-white text-sm md:text-base font-semibold hover:bg-zinc-600 transition-colors opacity-90 shadow-lg flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-zinc-400"
        >
          <span>ℹ️</span> More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;