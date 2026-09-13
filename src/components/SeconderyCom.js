import React from "react";
import MoviesList from "./MoviesList";
import { useSelector } from "react-redux";

const SeconderyCom = () => {
  const movies = useSelector((state) => state.movies);

  return (
    <div className="bg-black">
      {/* Responsive negative margin: gives Netflix-style hero overlap */}
      <div className="-mt-8 sm:-mt-16 md:-mt-24 lg:-mt-36 relative z-20 pb-8 space-y-2">
        <MoviesList
          title={"Now Playing"}
          movies={movies.nowPlayingMovies || movies.addNowPlayingMovies}
        />
        <MoviesList
          title={"Popular on Netflix"}
          movies={movies.popularMovies}
        />
        <MoviesList
          title={"Top Rated"}
          movies={movies.topRatedMovies}
        />
        <MoviesList
          title={"Upcoming Releases"}
          movies={movies.upcomingMovies}
        />
        <MoviesList
          title={"Horror & Suspense"}
          movies={movies.horrorMovies}
        />
        <MoviesList
          title={"Comedy & Laughs"}
          movies={movies.comedyMovies}
        />
      </div>
    </div>
  );
};

export default SeconderyCom;