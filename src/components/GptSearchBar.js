import React, { useRef, useState } from "react";
import Language from "../utility/Language";
import { useDispatch, useSelector } from "react-redux";
import client from "../utility/openai";
import { searchMovies } from "../utility/tmdbApi";
import { addGptMovies } from "../utility/gptSlice";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const language = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const [isSearching, setIsSearching] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleGptSearch = async () => {
    const query = searchText.current?.value?.trim();
    if (!query) return;

    setIsSearching(true);
    setErrorMessage("");

    try {
      const gptInfo =
        "Act as a Movies Recommendation system, suggest 5 movies for the query: " +
        query +
        ". Only give me names of 5 movies, comma separated like: Sholay, Gaddar, KGF, Dhurandar, Kalki";

      const gptResults = await client.chat.completions.create({
        model: "openai/gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: gptInfo,
          },
        ],
      });

      const responseText = gptResults.choices[0]?.message?.content || "";
      const gptMovies = responseText
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean);

      if (gptMovies.length === 0) {
        setErrorMessage("No movie suggestions received. Please try another query.");
        setIsSearching(false);
        return;
      }

      // Fetch dynamic TMDB results for each suggested movie
      const promiseArray = gptMovies.map((movieName) => searchMovies(movieName));
      const tmdbResults = await Promise.all(promiseArray);

      dispatch(
        addGptMovies({
          movieName: gptMovies,
          movieResults: tmdbResults,
        })
      );
    } catch (error) {
      console.error("GPT search error:", error);
      setErrorMessage(
        "Search failed. Please check your connection or try a different search term."
      );
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="pt-20 md:pt-24 flex flex-col items-center px-4">
      <form
        className="w-full max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl bg-black/80 rounded-xl shadow-lg overflow-hidden"
        onSubmit={(e) => {
          e.preventDefault();
          handleGptSearch();
        }}
      >
        <div className="flex flex-col sm:flex-row">
          <input
            type="text"
            ref={searchText}
            disabled={isSearching}
            placeholder={Language[language]?.gptPlaceholder}
            className="flex-1 p-3 sm:p-4 text-sm sm:text-base text-black rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none focus:outline-none focus:ring-2 focus:ring-red-500 w-full disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="bg-red-700 text-white px-5 py-3 sm:py-4 text-sm sm:text-base font-semibold hover:bg-red-800 transition-colors rounded-b-xl sm:rounded-r-xl sm:rounded-bl-none whitespace-nowrap w-full sm:w-auto disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSearching ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Searching...</span>
              </>
            ) : (
              Language[language]?.search || "Search"
            )}
          </button>
        </div>
      </form>

      {errorMessage && (
        <p className="text-red-400 bg-black/70 px-4 py-2 rounded-md text-xs sm:text-sm mt-3 border border-red-500/30">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default GptSearchBar;