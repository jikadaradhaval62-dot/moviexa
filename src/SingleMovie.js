import React from "react";
import { NavLink, useParams } from "react-router-dom";
import useFetch from "./useFetch";
import { useGlobalContext } from "./context";

const FALLBACK = "https://via.placeholder.com/600x900?text=No+Poster";

const SingleMovie = () => {
  const { id } = useParams();
  const { toggleFav, isFav } = useGlobalContext();

  const { isLoading, movie, isError } = useFetch(`&i=${id}&plot=full`);

  if (isLoading) {
    return (
      <section className="movie-section">
        <div className="loading">
          <div className="spinner" />
          <p>Loading details...</p>
        </div>
      </section>
    );
  }

  if (isError.show || !movie || !movie.Title) {
    return (
      <section className="movie-section">
        <div className="loading">Movie not found!</div>
      </section>
    );
  }

  const openTrailer = () => {
    const q = encodeURIComponent(`${movie.Title} ${movie.Year} official trailer`);
    window.open(`https://www.youtube.com/results?search_query=${q}`, "_blank");
  };

  const favActive = isFav(movie.imdbID);

  return (
    <section className="movie-section">
      <div className="movie-card">
        <figure>
          <img
            src={movie.Poster}
            alt={movie.Title}
            onError={(e) => (e.currentTarget.src = FALLBACK)}
          />
        </figure>

        <div className="card-content">
          <p className="title">{movie.Title}</p>

          <p className="card-text">
            {movie.Year} • {movie.Genre}
          </p>

          <p className="card-text">
            {movie.imdbRating} / 10 • {movie.Country}
          </p>

          <p className="card-text">{movie.Plot}</p>

          {/* ✅ Trailer + Favourite */}
          <div className="btn-row">
            <button className="btn primary btn-anim" onClick={openTrailer}>
              ▶ Watch Trailer
            </button>

            <button
              className={`btn ghost ${favActive ? "active" : ""}`}
              onClick={() =>
                toggleFav({
                  imdbID: movie.imdbID,
                  Title: movie.Title,
                  Poster: movie.Poster,
                })
              }
              title="Add to favourites"
            >
              {favActive ? "♥ Favourited" : "♡ Add Favourite"}
            </button>
          </div>

          <NavLink to="/" className="back-btn">
            Go Back
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default SingleMovie;