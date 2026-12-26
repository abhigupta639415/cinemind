import "@testing-library/jest-dom";
import React from "react";
import { act, render, screen } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import Browse from "./Browse";
import moviesReducer, { setSelectedMovieId } from "../utility/moviesSlice";
import gptReducer, { toggleGptSearch } from "../utility/gptSlice";

jest.mock("./Header", () => () => <div>Header</div>);
jest.mock("./GptSearch", () => ({ __esModule: true, default: () => <div>AI search page</div> }));
jest.mock("./MovieDetailsModal", () => ({ __esModule: true, default: () => <div>Movie details</div> }));
jest.mock("../utility/tmdbApi", () => {
  const empty = () => Promise.resolve([]);
  return {
    getNowPlayingMovies: empty,
    getPopularMovies: empty,
    getTopRatedMovies: empty,
    getUpcomingMovies: empty,
    getGenreMovies: empty,
  };
});

const renderBrowse = () => {
  const store = configureStore({ reducer: { movies: moviesReducer, gpt: gptReducer } });
  render(
    <Provider store={store}>
      <Browse />
    </Provider>
  );
  return store;
};

test("does not render the lazy sections until they are needed", async () => {
  renderBrowse();
  expect(await screen.findByText("Now Playing")).toBeInTheDocument();
  expect(screen.queryByText("AI search page")).not.toBeInTheDocument();
  expect(screen.queryByText("Movie details")).not.toBeInTheDocument();
});

test("shows the Suspense fallback, then AI search", async () => {
  const store = renderBrowse();
  act(() => {
    store.dispatch(toggleGptSearch());
  });
  expect(screen.getByRole("status")).toHaveTextContent("Loading AI search...");
  expect(await screen.findByText("AI search page")).toBeInTheDocument();
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});

test("shows the Suspense fallback, then movie details", async () => {
  const store = renderBrowse();
  act(() => {
    store.dispatch(setSelectedMovieId(1));
  });
  expect(screen.getByRole("status")).toHaveTextContent("Loading movie details...");
  expect(await screen.findByText("Movie details")).toBeInTheDocument();
});
