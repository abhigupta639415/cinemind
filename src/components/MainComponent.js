import React, { useMemo } from "react";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";
import { useSelector } from "react-redux";

const MainComponent = () => {
  const movies = useSelector(
    (state) => state.movies?.nowPlayingMovies || state.movies?.addNowPlayingMovies
  );

  // Dynamically select a quality featured movie that has both a valid backdrop and overview
  const mainMovie = useMemo(() => {
    if (!movies || movies.length === 0) return null;
    const candidate = movies.find(
      (m) => m.backdrop_path && m.overview && m.overview.trim().length > 30
    );
    return candidate || movies[0];
  }, [movies]);

  if (!mainMovie) return null;

  const { title, overview, id, backdrop_path, vote_average } = mainMovie;

  return (
    <div className="relative w-full overflow-hidden aspect-video bg-black">
      <VideoTitle
        id={id}
        title={title}
        overview={overview}
        rating={vote_average}
        backdrop_path={backdrop_path}
      />
      <VideoBackground id={id} backdrop_path={backdrop_path} />
    </div>
  );
};

export default MainComponent;