import React, { useState, useEffect } from "react";
import { getMovieVideos } from "../utility/tmdbApi";
import { TMDB_BACKDROP_URL } from "../utility/constant";

const VideoBackground = ({ id, backdrop_path }) => {
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;
    setLoading(true);

    const fetchTrailer = async () => {
      const videos = await getMovieVideos(id);
      if (!isMounted) return;

      if (videos && videos.length > 0) {
        // Preference: Official Trailer > Trailer > Teaser > Any YouTube video
        const official = videos.find(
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
        const fallback = videos.find((v) => v.site === "YouTube");

        const selected = official || anyTrailer || teaser || fallback;
        if (selected?.key) {
          setTrailerKey(selected.key);
        } else {
          setTrailerKey(null);
        }
      } else {
        setTrailerKey(null);
      }
      setLoading(false);
    };

    fetchTrailer();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return (
    <div className="w-full aspect-video overflow-hidden bg-black relative">
      {trailerKey ? (
        <iframe
          className="w-full h-full aspect-video scale-125 pointer-events-none"
          src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&rel=0`}
          title="Featured Movie Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : backdrop_path ? (
        /* Graceful fallback: render high-res backdrop if trailer is unavailable */
        <img
          src={TMDB_BACKDROP_URL + backdrop_path}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-zinc-900" />
      )}

      {/* Top and bottom subtle overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 pointer-events-none" />
    </div>
  );
};

export default VideoBackground;