import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utility/moviesSlice";
import { getNowPlayingMovies } from "../utility/tmdbApi";

const useNowPlayingMovies = () => {
  const dispatch = useDispatch();
  const nowPlayingMovies = useSelector((state) => state.movies.nowPlayingMovies);

  const fetchMovies = async () => {
    const movies = await getNowPlayingMovies();
    if (movies && movies.length > 0) {
      dispatch(addNowPlayingMovies(movies));
    }
  };

  useEffect(() => {
    // Only fetch if not already present in Redux store (caching)
    if (!nowPlayingMovies) {
      fetchMovies();
    }
  }, [nowPlayingMovies]);
};

export default useNowPlayingMovies;