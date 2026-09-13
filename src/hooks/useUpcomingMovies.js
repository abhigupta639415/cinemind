import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUpcomingMovies } from "../utility/moviesSlice";
import { getUpcomingMovies } from "../utility/tmdbApi";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();
  const upcomingMovies = useSelector((state) => state.movies.upcomingMovies);

  const fetchMovies = async () => {
    const movies = await getUpcomingMovies();
    if (movies && movies.length > 0) {
      dispatch(addUpcomingMovies(movies));
    }
  };

  useEffect(() => {
    if (!upcomingMovies) {
      fetchMovies();
    }
  }, [upcomingMovies]);
};

export default useUpcomingMovies;
