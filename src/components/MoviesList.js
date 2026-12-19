import React from "react";
import MoviesCard from "./MoviesCard";

export const MovieListSkeleton = ({ count = 6 }) => {
  return (
    <div className="flex gap-2 sm:gap-3 py-2 flex-nowrap">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="
            flex-shrink-0
            w-24 h-36
            sm:w-32 sm:h-48
            md:w-40 md:h-60
            lg:w-48 lg:h-72
            xl:w-56 xl:h-84
            rounded-md
            bg-zinc-800/70
            animate-pulse
          "
        />
      ))}
    </div>
  );
};

const MoviesList = ({ title, movies, isLoading, emptyMessage }) => {
  const showSkeleton = typeof isLoading === "boolean" ? isLoading : !movies;
  const isEmpty = !showSkeleton && (!movies || movies.length === 0);

  return (
    <div className="py-2 md:py-3">
      {/* Responsive section title */}
      <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mb-2 px-3 sm:px-5 text-white flex items-center gap-2">
        {title}
      </h2>

      {/* Horizontal scroll container — only this row scrolls, not the page */}
      <div className="flex overflow-x-auto scrollbar-hide px-3 sm:px-5">
        {showSkeleton ? (
          <MovieListSkeleton />
        ) : isEmpty ? (
          <p className="text-xs sm:text-sm text-zinc-400 italic py-4">
            {emptyMessage || "No movies found."}
          </p>
        ) : (
          <div className="flex gap-2 sm:gap-3 py-2 flex-nowrap">
            {movies.map((movie) => (
              <MoviesCard
                key={movie.id}
                movie={movie}
                poster_path={movie?.poster_path}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MoviesList;
