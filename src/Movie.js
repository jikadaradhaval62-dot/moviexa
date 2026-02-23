import React from "react";
import { NavLink } from "react-router-dom";
import { useGlobalContext } from "./context";

const imgUrl = "https://via.placeholder.com/200/200";

const Movie = () => {
  const { movie, isLoading, toggleFav, isFav } = useGlobalContext();

 if (isLoading) {
  return (
    <section className="movie-page">
      <div className="grid grid-4-col">
        {Array.from({ length: 8 }).map((_, i) => (
          <div className="card skeleton" key={i}>
            <div className="sk-poster shimmer" />
            <div className="sk-line shimmer" />
          </div>
        ))}
      </div>
    </section>
  );
}
  return (
    <section className="movie-page">
      <div className="grid grid-4-col">
        {movie
          ? movie.map((curMovieElem) => {
              const { imdbID, Title, Poster } = curMovieElem;
              const movieName = Title.substring(0, 15);

              return (
                <NavLink to={`/movie/${imdbID}`} key={imdbID}>
                  <div className="card">
                    <button
                      className={`fav-btn ${isFav(imdbID) ? "active" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFav({ imdbID, Title, Poster });
                      }}
                      aria-label="toggle favourite"
                      title="Favourite"
                    >
                      ♥
                    </button>

                    <div className="card-info">
                      <h2>
                        {movieName.length > 13 ? `${movieName}...` : movieName}
                      </h2>
                      <img src={Poster === "N/A" ? imgUrl : Poster} alt={Title} />
                    </div>
                  </div>
                </NavLink>
              );
            })
          : ""}
      </div>
    </section>
  );
};

export default Movie;