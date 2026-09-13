import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addHorrorMovies, addComedyMovies } from "../utility/moviesSlice";
import { getGenreMovies } from "../utility/tmdbApi";

const HORROR_GENRE_ID = 27;
const COMEDY_GENRE_ID = 35;

const useGenreMovies = () => {
  const dispatch = useDispatch();
  const horrorMovies = useSelector((state) => state.movies.horrorMovies);
  const comedyMovies = useSelector((state) => state.movies.comedyMovies);

  const fetchGenreMovies = async () => {
    if (!horrorMovies) {
      const horror = await getGenreMovies(HORROR_GENRE_ID);
      if (horror && horror.length > 0) {
        dispatch(addHorrorMovies(horror));
      }
    }

    if (!comedyMovies) {
      const comedy = await getGenreMovies(COMEDY_GENRE_ID);
      if (comedy && comedy.length > 0) {
        dispatch(addComedyMovies(comedy));
      }
    }
  };

  useEffect(() => {
    fetchGenreMovies();
  }, [horrorMovies, comedyMovies]);
};

export default useGenreMovies;
