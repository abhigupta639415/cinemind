import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPopularMovies } from "../utility/moviesSlice";
import { getPopularMovies } from "../utility/tmdbApi";

const usePopularMovies = () => {
  const dispatch = useDispatch();
  const popularMovies = useSelector((state) => state.movies.popularMovies);

  const fetchMovies = async () => {
    const movies = await getPopularMovies();
    if (movies && movies.length > 0) {
      dispatch(addPopularMovies(movies));
    }
  };

  useEffect(() => {
    if (!popularMovies) {
      fetchMovies();
    }
  }, [popularMovies]);
};

export default usePopularMovies;
