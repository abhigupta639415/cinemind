import React from "react";
import Header from "./Header";
import useNowPlayingMovies from "../hooks/useNowPlaymovies";
import usePopularMovies from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useUpcomingMovies from "../hooks/useUpcomingMovies";
import useGenreMovies from "../hooks/useGenreMovies";
import MainComponent from "./MainComponent";
import SeconderyCom from "./SeconderyCom";
import GptSearch from "./GptSearch";
import MovieDetailsModal from "./MovieDetailsModal";
import { useSelector } from "react-redux";

const Browse = () => {
  const gptSearch = useSelector((state) => state.gpt?.ShowgptSearch);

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
        <GptSearch />
      ) : (
        <>
          <MainComponent />
          <SeconderyCom />
        </>
      )}
      {/* Dynamic Movie Details & Trailer Modal */}
      <MovieDetailsModal />
    </div>
  );
};

export default Browse;