import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTopRatedMovies } from "../utility/moviesSlice";
import { getTopRatedMovies } from "../utility/tmdbApi";

const useTopRatedMovies = () => {
  const dispatch = useDispatch();
  const topRatedMovies = useSelector((state) => state.movies.topRatedMovies);

  const fetchMovies = async () => {
    const movies = await getTopRatedMovies();
    if (movies && movies.length > 0) {
      dispatch(addTopRatedMovies(movies));
    }
  };

  useEffect(() => {
    if (!topRatedMovies) {
      fetchMovies();
    }
  }, [topRatedMovies]);
};

export default useTopRatedMovies;
