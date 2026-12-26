import React, { lazy, Suspense } from "react";
import Header from "./Header";
import useNowPlayingMovies from "../hooks/useNowPlaymovies";
import usePopularMovies from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useUpcomingMovies from "../hooks/useUpcomingMovies";
import useGenreMovies from "../hooks/useGenreMovies";
import MainComponent from "./MainComponent";
import SeconderyCom from "./SeconderyCom";
import Loader from "./Loader";
import ChunkErrorBoundary from "./ChunkErrorBoundary";
import { useSelector } from "react-redux";

// Component-based code splitting: GptSearch pulls in the large OpenAI SDK, and most
// visits never open it, so both chunks are downloaded on first use.
const GptSearch = lazy(() =>
  import(/* webpackChunkName: "gpt-search" */ "./GptSearch")
);
const MovieDetailsModal = lazy(() =>
  import(/* webpackChunkName: "movie-details" */ "./MovieDetailsModal")
);

const Browse = () => {
  const gptSearch = useSelector((state) => state.gpt?.ShowgptSearch);
  const selectedMovieId = useSelector((state) => state.movies.selectedMovieId);

  // Fetch all dynamic categories from TMDB with Redux caching
  useNowPlayingMovies();
  usePopularMovies();
  useTopRatedMovies();
  useUpcomingMovies();
  useGenreMovies();

  return (
    <div className="bg-black min-h-screen text-white">
      <Header />
      {gptSearch ? (
        <ChunkErrorBoundary>
          <Suspense fallback={<Loader label="Loading AI search..." />}>
            <GptSearch />
          </Suspense>
        </ChunkErrorBoundary>
      ) : (
        <>
          <MainComponent />
          <SeconderyCom />
        </>
      )}
      {/* Dynamic Movie Details & Trailer Modal */}
      {selectedMovieId && (
        <ChunkErrorBoundary>
          <Suspense fallback={<Loader overlay label="Loading movie details..." />}>
            <MovieDetailsModal />
          </Suspense>
        </ChunkErrorBoundary>
      )}
    </div>
  );
};

export default Browse;