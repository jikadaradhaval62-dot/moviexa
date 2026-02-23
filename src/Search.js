import React, { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { useGlobalContext } from "./context";

const imgUrl = "https://via.placeholder.com/200/200";

const Search = () => {
  const { query, setQuery, movie, isLoading } = useGlobalContext();
  const [focus, setFocus] = useState(false);

  const suggestions = useMemo(() => {
    if (!Array.isArray(movie)) return [];
    // top 6 suggestions
    return movie.slice(0, 6);
  }, [movie]);

  return (
    <section className="search-section">
      <h2>Search your favourite movie</h2>

      <div className="search-wrap">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 150)}
        />

        {/* suggestions dropdown */}
        {focus && query?.trim()?.length > 1 && (
          <div className="suggest-box">
            {isLoading ? (
              <div className="suggest-loading">
                <div className="mini-spinner" />
                <p>Searching...</p>
              </div>
            ) : suggestions.length ? (
              suggestions.map((m) => (
                <NavLink
                  to={`/movie/${m.imdbID}`}
                  key={m.imdbID}
                  className="suggest-item"
                >
                  <img
                    src={m.Poster === "N/A" ? imgUrl : m.Poster}
                    alt={m.Title}
                  />
                  <div className="suggest-meta">
                    <p className="suggest-title">{m.Title}</p>
                    <p className="suggest-sub">{m.Year}</p>
                  </div>
                </NavLink>
              ))
            ) : (
              <div className="suggest-empty">No results</div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Search;