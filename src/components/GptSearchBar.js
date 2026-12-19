import React from "react";
import { useSelector } from "react-redux";
import Language from "../utility/Language";

const GptSearchBar = ({
  query,
  onQueryChange,
  onSearch,
  onClear,
  hasResults,
  isSearching,
  errorMessage,
}) => {
  const language = useSelector((store) => store.config.lang) || "en";
  const t = Language[language] || Language.en;
  const isEmpty = !query || !query.trim();

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 flex flex-col items-center px-4">
      {/* Heading */}
      <div className="text-center max-w-2xl mb-5">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow">
          {t.gptHeading}
        </h1>
        <p className="text-xs sm:text-sm md:text-base text-zinc-300 mt-1.5">
          {t.gptSubheading}
        </p>
      </div>

      {/* Search Form */}
      <form
        className="w-full max-w-sm sm:max-w-lg md:max-w-2xl bg-black/85 border border-white/15 rounded-2xl shadow-2xl p-1.5 sm:p-2 backdrop-blur-md"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
      >
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            disabled={isSearching}
            placeholder={t.gptPlaceholder}
            aria-label={t.gptPlaceholder}
            className="flex-1 px-4 py-3 text-sm sm:text-base bg-zinc-900/90 text-white placeholder-zinc-400 rounded-xl border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 w-full disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isSearching || isEmpty}
            className="bg-red-600 text-white px-6 py-3 text-sm sm:text-base font-semibold hover:bg-red-700 transition-colors rounded-xl whitespace-nowrap w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
          >
            {isSearching ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>{t.searching}</span>
              </>
            ) : (
              t.search
            )}
          </button>
        </div>
      </form>

      {/* Inline error / validation banner */}
      {errorMessage && (
        <div
          role="alert"
          className="w-full max-w-sm sm:max-w-lg md:max-w-2xl text-red-200 bg-red-950/80 border border-red-500/40 px-4 py-2.5 rounded-xl text-xs sm:text-sm mt-3 flex items-start justify-between gap-3"
        >
          <span>{errorMessage}</span>
          {hasResults && (
            <button
              type="button"
              onClick={onClear}
              className="text-red-300 hover:text-white font-semibold underline whitespace-nowrap"
            >
              {t.clearBackToSuggestions}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default GptSearchBar;
