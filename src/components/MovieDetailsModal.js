import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearSelectedMovie } from "../utility/moviesSlice";
import { getMovieDetails, getMovieVideos } from "../utility/tmdbApi";
import { IMG_CDN_URL, TMDB_BACKDROP_URL } from "../utility/constant";

const MovieDetailsModal = () => {
  const dispatch = useDispatch();
  const selectedMovieId = useSelector((state) => state.movies.selectedMovieId);

  const [movieDetails, setMovieDetails] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedMovieId) return;

    let isMounted = true;
    setLoading(true);
    setMovieDetails(null);
    setTrailerKey(null);

    const loadData = async () => {
      // Fetch details and videos in parallel
      const [details, videos] = await Promise.all([
        getMovieDetails(selectedMovieId),
        getMovieVideos(selectedMovieId),
      ]);

      if (!isMounted) return;

      if (details) {
        setMovieDetails(details);
      }

      if (videos && videos.length > 0) {
        // Preference: Official Trailer > any Trailer > Teaser > any YouTube video
        const officialTrailer = videos.find(
          (v) =>
            v.site === "YouTube" &&
            v.type === "Trailer" &&
            v.name?.toLowerCase().includes("official")
        );
        const anyTrailer = videos.find(
          (v) => v.site === "YouTube" && v.type === "Trailer"
        );
        const teaser = videos.find(
          (v) => v.site === "YouTube" && v.type === "Teaser"
        );
        const fallbackVideo = videos.find((v) => v.site === "YouTube");

        const selectedVideo =
          officialTrailer || anyTrailer || teaser || fallbackVideo;
        if (selectedVideo?.key) {
          setTrailerKey(selectedVideo.key);
        }
      }

      setLoading(false);
    };

    loadData();

    // Close on escape key
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        dispatch(clearSelectedMovie());
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      isMounted = false;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMovieId, dispatch]);

  if (!selectedMovieId) return null;

  const handleClose = () => {
    dispatch(clearSelectedMovie());
  };

  const formatRuntime = (mins) => {
    if (!mins) return null;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return hours > 0 ? `${hours}h ${remainingMins}m` : `${remainingMins}m`;
  };

  const releaseYear = movieDetails?.release_date
    ? new Date(movieDetails.release_date).getFullYear()
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-3xl bg-zinc-900 text-white rounded-xl shadow-2xl overflow-hidden border border-zinc-700 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-30 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-white text-lg font-bold border border-zinc-600 transition-colors"
        >
          ✕
        </button>

        {loading ? (
          <div className="flex flex-col items-center justify-center p-12 min-h-[350px]">
            <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-zinc-400 text-sm">Loading movie details...</p>
          </div>
        ) : (
          <div>
            {/* Media Banner: YouTube Trailer or Backdrop Image */}
            <div className="relative w-full aspect-video bg-black overflow-hidden">
              {trailerKey ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=0&controls=1&rel=0`}
                  title={movieDetails?.title || "Movie Trailer"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : movieDetails?.backdrop_path ? (
                <div className="relative w-full h-full">
                  <img
                    src={TMDB_BACKDROP_URL + movieDetails.backdrop_path}
                    alt={movieDetails.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-black/40" />
                  <div className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm bg-black/60 px-3 py-1.5 rounded text-zinc-300 w-fit backdrop-blur-sm">
                    🎬 Official trailer not available for this title
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-400 text-sm">
                  No preview available
                </div>
              )}
            </div>

            {/* Movie Details Content */}
            <div className="p-4 sm:p-6 md:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
                    {movieDetails?.title || "Movie Details"}
                  </h2>
                  {movieDetails?.tagline && (
                    <p className="text-xs sm:text-sm italic text-zinc-400 mt-1">
                      "{movieDetails.tagline}"
                    </p>
                  )}
                </div>

                {/* Rating Badge */}
                {movieDetails?.vote_average > 0 && (
                  <div className="flex items-center gap-1 text-emerald-400 font-semibold text-sm sm:text-base flex-shrink-0">
                    <span>★</span>
                    <span>{movieDetails.vote_average.toFixed(1)}/10</span>
                    <span className="text-zinc-400 text-xs font-normal">
                      ({movieDetails.vote_count?.toLocaleString()} votes)
                    </span>
                  </div>
                )}
              </div>

              {/* Metadata Row: Year, Runtime, Genres */}
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-300">
                {releaseYear && (
                  <span className="bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700">
                    {releaseYear}
                  </span>
                )}
                {movieDetails?.runtime > 0 && (
                  <span className="bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700">
                    {formatRuntime(movieDetails.runtime)}
                  </span>
                )}
                {movieDetails?.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-red-900/40 text-red-300 border border-red-800/60 px-2 py-0.5 rounded-full text-xs"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              {/* Overview */}
              <div className="pt-2">
                <h3 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                  Overview
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-zinc-200 leading-relaxed max-h-48 overflow-y-auto pr-1">
                  {movieDetails?.overview || "No overview available for this title."}
                </p>
              </div>

              {/* Cast & Credits */}
              {movieDetails?.credits?.cast && movieDetails.credits.cast.length > 0 && (
                <div className="pt-2 text-xs text-zinc-400">
                  <span className="font-semibold text-zinc-300">Cast: </span>
                  {movieDetails.credits.cast
                    .slice(0, 5)
                    .map((actor) => actor.name)
                    .join(", ")}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetailsModal;
