import { createSlice } from "@reduxjs/toolkit";

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    addNowPlayingMovies: null, // Kept for backward compatibility
    nowPlayingMovies: null,
    popularMovies: null,
    topRatedMovies: null,
    upcomingMovies: null,
    trendingMovies: null,
    popularIndiaMovies: null,
    horrorMovies: null,
    comedyMovies: null,
    selectedMovieId: null,
    selectedMovieDetails: null,
    addTailerVideo: null, // Kept for backward compatibility
    trailerVideos: {}, // Keyed by movieId for efficient caching
  },
  reducers: {
    addNowPlayingMovies: (state, action) => {
      state.addNowPlayingMovies = action.payload;
      state.nowPlayingMovies = action.payload;
    },
    addPopularMovies: (state, action) => {
      state.popularMovies = action.payload;
    },
    addTopRatedMovies: (state, action) => {
      state.topRatedMovies = action.payload;
    },
    addUpcomingMovies: (state, action) => {
      state.upcomingMovies = action.payload;
    },
    addTrendingMovies: (state, action) => {
      state.trendingMovies = action.payload;
    },
    addPopularIndiaMovies: (state, action) => {
      state.popularIndiaMovies = action.payload;
    },
    addHorrorMovies: (state, action) => {
      state.horrorMovies = action.payload;
    },
    addComedyMovies: (state, action) => {
      state.comedyMovies = action.payload;
    },
    addTailerVideo: (state, action) => {
      state.addTailerVideo = action.payload;
    },
    setTrailerVideo: (state, action) => {
      const { movieId, trailer } = action.payload;
      state.trailerVideos[movieId] = trailer;
    },
    setSelectedMovieId: (state, action) => {
      state.selectedMovieId = action.payload;
    },
    setSelectedMovieDetails: (state, action) => {
      state.selectedMovieDetails = action.payload;
    },
    clearSelectedMovie: (state) => {
      state.selectedMovieId = null;
      state.selectedMovieDetails = null;
    },
  },
});

export const {
  addNowPlayingMovies,
  addPopularMovies,
  addTopRatedMovies,
  addUpcomingMovies,
  addTrendingMovies,
  addPopularIndiaMovies,
  addHorrorMovies,
  addComedyMovies,
  addTailerVideo,
  setTrailerVideo,
  setSelectedMovieId,
  setSelectedMovieDetails,
  clearSelectedMovie,
} = moviesSlice.actions;

export default moviesSlice.reducer;
