import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import GptSearchBar from "./GptSearchBar";
import GptMoviesList from "./GptMoviesList";
import MoviesList from "./MoviesList";
import client from "../utility/openai";
import {
  getPopularInIndiaMovies,
  getTopRatedMoviesWithStatus,
  getTrendingMovies,
  searchMovies,
} from "../utility/tmdbApi";
import {
  addPopularIndiaMovies,
  addTopRatedMovies,
  addTrendingMovies,
} from "../utility/moviesSlice";
import { addGptMovies, clearGptMovies } from "../utility/gptSlice";
import { BG_URL } from "../utility/constant";
import Language from "../utility/Language";

const GptSearch = () => {
  const dispatch = useDispatch();
  const language = useSelector((store) => store.config.lang) || "en";
  const t = Language[language] || Language.en;

  const { movieName, lastQuery } = useSelector((store) => store.gpt);
  const { trendingMovies, topRatedMovies, popularIndiaMovies } = useSelector(
    (store) => store.movies
  );

  const [query, setQuery] = useState(lastQuery || "");
  const [isSearching, setIsSearching] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [recLoading, setRecLoading] = useState(false);
  const [recError, setRecError] = useState(false);
  const hasFetchedRef = useRef(false);

  const loadRecommendations = useCallback(async () => {
    const needsTrending = !trendingMovies || trendingMovies.length === 0;
    const needsTopRated = !topRatedMovies || topRatedMovies.length === 0;
    const needsIndia = !popularIndiaMovies || popularIndiaMovies.length === 0;

    if (!needsTrending && !needsTopRated && !needsIndia) {
      setRecError(false);
      return;
    }

    setRecLoading(true);
    setRecError(false);

    const [trendingRes, topRatedRes, indiaRes] = await Promise.all([
      needsTrending ? getTrendingMovies() : Promise.resolve(trendingMovies),
      needsTopRated
        ? getTopRatedMoviesWithStatus()
        : Promise.resolve(topRatedMovies),
      needsIndia
        ? getPopularInIndiaMovies()
        : Promise.resolve(popularIndiaMovies),
    ]);

    let anySuccess = false;
    if (needsTrending && trendingRes && trendingRes.length > 0) {
      dispatch(addTrendingMovies(trendingRes));
      anySuccess = true;
    } else if (!needsTrending) {
      anySuccess = true;
    }

    if (needsTopRated && topRatedRes && topRatedRes.length > 0) {
      dispatch(addTopRatedMovies(topRatedRes));
      anySuccess = true;
    } else if (!needsTopRated) {
      anySuccess = true;
    }

    if (needsIndia && indiaRes && indiaRes.length > 0) {
      dispatch(addPopularIndiaMovies(indiaRes));
      anySuccess = true;
    } else if (!needsIndia) {
      anySuccess = true;
    }

    if (!anySuccess) {
      setRecError(true);
    }

    setRecLoading(false);
  }, [dispatch, trendingMovies, topRatedMovies, popularIndiaMovies]);

  useEffect(() => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;
    loadRecommendations();
  }, [loadRecommendations]);

  const runGptSearch = useCallback(
    async (rawQuery) => {
      const trimmed = (rawQuery ?? query).trim();
      if (!trimmed) {
        setErrorMessage(t.emptyQueryError);
        return;
      }

      setQuery(trimmed);
      setIsSearching(true);
      setErrorMessage("");

      try {
        const gptPrompt =
          "Act as a Movies Recommendation system, suggest 5 movies for the query: " +
          trimmed +
          ". Only give me names of 5 movies, comma separated like: Sholay, Gaddar, KGF, Dhurandar, Kalki";

        const gptResults = await client.chat.completions.create({
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "user",
              content: gptPrompt,
            },
          ],
        });

        const responseText = gptResults.choices[0]?.message?.content || "";
        const gptMovies = responseText
          .split(",")
          .map((m) => m.trim().replace(/^[\d.)\s-]+/, ""))
          .filter(Boolean)
          .slice(0, 5);

        if (gptMovies.length === 0) {
          setErrorMessage(t.noSuggestionsError);
          setIsSearching(false);
          return;
        }

        const promiseArray = gptMovies.map((name) => searchMovies(name));
        const tmdbResults = await Promise.all(promiseArray);

        dispatch(
          addGptMovies({
            movieName: gptMovies,
            movieResults: tmdbResults,
            query: trimmed,
          })
        );
      } catch (error) {
        console.error("GPT search error:", error);
        setErrorMessage(t.searchFailedError);
      } finally {
        setIsSearching(false);
      }
    },
    [dispatch, query, t.emptyQueryError, t.noSuggestionsError, t.searchFailedError]
  );

  const handleChipClick = (chipText) => {
    setQuery(chipText);
    runGptSearch(chipText);
  };

  const handleClear = () => {
    setQuery("");
    setErrorMessage("");
    dispatch(clearGptMovies());
  };

  const hasSearchResults = Boolean(movieName);
  const allRowsFailed =
    recError &&
    (!trendingMovies || trendingMovies.length === 0) &&
    (!topRatedMovies || topRatedMovies.length === 0) &&
    (!popularIndiaMovies || popularIndiaMovies.length === 0);

  return (
    <div className="min-h-screen overflow-y-auto pb-12">
      {/* Fixed, viewport-filling background image */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <img
          src={BG_URL}
          alt="CineMind Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/80 to-black/95" />
      </div>

      <GptSearchBar
        query={query}
        onQueryChange={(value) => {
          setQuery(value);
          if (errorMessage) setErrorMessage("");
        }}
        onSearch={() => runGptSearch(query)}
        onClear={handleClear}
        hasResults={hasSearchResults}
        isSearching={isSearching}
        errorMessage={errorMessage}
      />

      {isSearching || hasSearchResults ? (
        <GptMoviesList isSearching={isSearching} onClear={handleClear} />
      ) : (
        <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-6 space-y-6">
          {/* Suggestion Chips Card */}
          <div className="bg-black/75 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                {t.suggestedForYou}
              </h2>
              <span className="text-xs sm:text-sm text-zinc-400">
                {t.tryPrompts}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {t.suggestionChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium text-zinc-100 bg-zinc-900/90 border border-zinc-700 hover:border-red-500 hover:bg-red-600/20 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <span className="text-red-500 mr-1.5">✦</span>
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Default TMDB Movie Rows */}
          {allRowsFailed ? (
            <div className="bg-black/80 border border-red-500/30 rounded-2xl p-6 sm:p-10 text-center shadow-xl">
              <p className="text-base sm:text-lg font-semibold text-white mb-2">
                {t.recommendationsErrorTitle}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mb-5">
                {t.recommendationsErrorSubtitle}
              </p>
              <button
                type="button"
                onClick={loadRecommendations}
                className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                {t.retry}
              </button>
            </div>
          ) : (
            <div className="bg-black/75 backdrop-blur-md border border-white/10 rounded-2xl py-3 sm:py-4 space-y-2 shadow-2xl">
              <MoviesList
                title={t.trendingNow}
                movies={trendingMovies}
                isLoading={recLoading && !trendingMovies}
                emptyMessage={t.movieListEmpty}
              />
              <MoviesList
                title={t.topRated}
                movies={topRatedMovies}
                isLoading={recLoading && !topRatedMovies}
                emptyMessage={t.movieListEmpty}
              />
              <MoviesList
                title={t.popularInIndia}
                movies={popularIndiaMovies}
                isLoading={recLoading && !popularIndiaMovies}
                emptyMessage={t.movieListEmpty}
              />
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default GptSearch;
