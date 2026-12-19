import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gpt",
  initialState: {
    ShowgptSearch: false,
    movieName: null,
    movieResults: null,
    lastQuery: "",
  },
  reducers: {
    toggleGptSearch: (state) => {
      state.ShowgptSearch = !state.ShowgptSearch;
    },
    addGptMovies: (state, action) => {
      const { movieName, movieResults, query } = action.payload;
      state.movieName = movieName;
      state.movieResults = movieResults;
      if (typeof query === "string") {
        state.lastQuery = query;
      }
    },
    clearGptMovies: (state) => {
      state.movieName = null;
      state.movieResults = null;
      state.lastQuery = "";
    },
  },
});

export const { toggleGptSearch, addGptMovies, clearGptMovies } = gptSlice.actions;
export default gptSlice.reducer;
