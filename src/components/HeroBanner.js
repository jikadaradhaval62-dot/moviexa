import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import useFetch from "../useFetch";

const HeroBanner = ({ heroQuery = "trending" }) => {
  const nav = useNavigate();

  // first fetch a list
  const { isLoading, movie } = useFetch(heroQuery);

  // pick first imdbID from list
  const heroId = useMemo(() => {
    if (!Array.isArray(movie) || !movie.length) return null;
    return movie[0]?.imdbID || null;
  }, [movie]);

  // fetch hero detail
  const { movie: heroDetail } = useFetch(heroId ? `&i=${heroId}&plot=full` : "");

  const bg =
    heroDetail?.Poster && heroDetail?.Poster !== "N/A" ? heroDetail.Poster : "";

  return (
    <section className="hero">
      <div
        className="hero-bg"
        style={{
          backgroundImage: bg ? `url(${bg})` : "none",
        }}
      />

      <div className="hero-overlay" />

      <div className="hero-content">
        {isLoading ? (
          <div className="hero-skel shimmer" />
        ) : (
          <>
            <h1 className="hero-title">{heroDetail?.Title || "Featured"}</h1>

            <div className="hero-meta">
              <span>{heroDetail?.Year}</span>
              <span>•</span>
              <span>{heroDetail?.Rated}</span>
              <span>•</span>
              <span>{heroDetail?.Runtime}</span>
              <span>•</span>
              <span>{heroDetail?.Language}</span>
            </div>

            <p className="hero-plot">
              {heroDetail?.Plot && heroDetail?.Plot !== "N/A"
                ? heroDetail.Plot
                : "Browse movies like Netflix style with OMDb."}
            </p>

            <div className="hero-actions">
              <button
                className="btn primary btn-anim"
                onClick={() => heroDetail?.imdbID && nav(`/movie/${heroDetail.imdbID}`)}
              >
                ▶ Watch Now
              </button>

              <button
                className="btn square"
                onClick={() => alert("Added (demo)")}
                title="Add"
              >
                +
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default HeroBanner;