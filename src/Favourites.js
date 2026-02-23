import React from "react";
import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";
import { useGlobalContext } from "./context";

const FALLBACK = "https://via.placeholder.com/300x450?text=No+Poster";

const Favourites = () => {
  const { favs, toggleFav, isFav } = useGlobalContext();

  return (
    <div className="container">
      <Navbar />

      <div className="fav-head">
        <h2>Your Favourites</h2>
        <NavLink to="/" className="nav-btn">Home</NavLink>
      </div>

      {!favs.length ? (
        <div className="empty-state">
          <p>No favourites yet ❤️</p>
          <NavLink to="/" className="nav-btn">Go Home</NavLink>
        </div>
      ) : (
        <section className="movie-page">
          <div className="grid grid-4-col">
            {favs.map((m) => (
              <NavLink to={`/movie/${m.imdbID}`} key={m.imdbID} className="no-link">
                <div className="card">
                  <button
                    className={`fav-btn ${isFav(m.imdbID) ? "active" : ""}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFav(m);
                    }}
                    aria-label="toggle favourite"
                    title="Favourite"
                  >
                    ♥
                  </button>

                  <div className="card-info">
                    <h2>
                      {m.Title?.length > 16 ? `${m.Title.substring(0, 16)}...` : m.Title}
                    </h2>
                    <img
                      src={m.Poster === "N/A" ? FALLBACK : m.Poster}
                      alt={m.Title}
                      onError={(e) => (e.currentTarget.src = FALLBACK)}
                    />
                  </div>
                </div>
              </NavLink>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Favourites;