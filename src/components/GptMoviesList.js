import React from "react";
import { useSelector } from "react-redux";
import MoviesList, { MovieListSkeleton } from "./MoviesList";
import Language from "../utility/Language";

const GptMoviesList = ({ isSearching, onClear }) => {
  const language = useSelector((store) => store.config.lang) || "en";
  const t = Language[language] || Language.en;

  const { movieResults, movieName, lastQuery } = useSelector(
    (store) => store.gpt
  );

  if (isSearching) {
    return (
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-6">
        <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-5">
          <div className="flex items-center gap-3 text-zinc-200">
            <span className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm sm:text-base font-medium">
              {t.loadingRecommendations}
            </span>
          </div>
          {[0, 1].map((idx) => (
            <div key={idx} className="space-y-2 overflow-hidden">
              <div className="h-5 w-44 rounded bg-zinc-800/80 animate-pulse" />
              <MovieListSkeleton />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!movieName) return null;

  const safeResults = Array.isArray(movieResults) ? movieResults : [];
  const totalFound = safeResults.reduce(
    (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
    0
  );

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-6">
      <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl pt-4 pb-6 shadow-2xl">
        {/* Header bar with Clear / Back to suggestions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 pb-3 mb-2 border-b border-white/10">
          <h2 className="text-base sm:text-lg md:text-xl font-bold text-white">
            {t.resultsFor}{" "}
            <span className="text-red-400">"{lastQuery || movieName.join(", ")}"</span>
          </h2>
          <button
            type="button"
            onClick={onClear}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-600 transition-colors"
          >
            ← {t.clearBackToSuggestions}
          </button>
        </div>

        {totalFound === 0 ? (
          <div className="text-center py-10 px-4">
            <p className="text-base sm:text-lg font-semibold text-white mb-2">
              {t.noResultsTitle}
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 mb-5 max-w-md mx-auto">
              {t.noResultsSubtitle}
            </p>
            <button
              type="button"
              onClick={onClear}
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              {t.clearBackToSuggestions}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {movieName.map((name, index) => (
              <MoviesList
                key={`${name}-${index}`}
                title={name}
                movies={safeResults[index] || []}
                isLoading={false}
                emptyMessage={t.movieListEmpty}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default GptMoviesList;
