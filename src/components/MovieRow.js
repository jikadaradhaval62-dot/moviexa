import React, { useRef } from "react";
import { NavLink } from "react-router-dom";
import useFetch from "../useFetch";

const imgUrl = "https://via.placeholder.com/200/200";

const MovieRow = ({ title, query }) => {
  const { isLoading, movie } = useFetch(query);
  const rowRef = useRef(null);

  const scroll = (dir) => {
    rowRef.current?.scrollBy({ left: dir * 520, behavior: "smooth" });
  };

  const list = Array.isArray(movie) ? movie.slice(0, 14) : [];

  return (
    <section className="row">
      <div className="row-head">
        <h3>{title}</h3>
        <div className="row-arrows">
          <button className="neo-btn" onClick={() => scroll(-1)}>‹</button>
          <button className="neo-btn" onClick={() => scroll(1)}>›</button>
        </div>
      </div>

      {isLoading ? (
        <div className="row-skel">
          {Array.from({ length: 7 }).map((_, i) => (
            <div className="row-card skeleton" key={i}>
              <div className="row-poster shimmer" />
            </div>
          ))}
        </div>
      ) : (
        <div className="row-track" ref={rowRef}>
          {list.map((m) => (
            <NavLink to={`/movie/${m.imdbID}`} className="row-card" key={m.imdbID}>
              <img src={m.Poster === "N/A" ? imgUrl : m.Poster} alt={m.Title} />
            </NavLink>
          ))}
        </div>
      )}
    </section>
  );
};

export default MovieRow;