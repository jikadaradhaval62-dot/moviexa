import React, { useContext, useEffect, useMemo, useState, useCallback } from "react";
import useFetch from "./useFetch";

const AppContext = React.createContext();

const getLS = () => {
  try {
    return JSON.parse(localStorage.getItem("moviexa_favs")) || [];
  } catch {
    return [];
  }
};

const AppProvider = ({ children }) => {
  const [query, setQuery] = useState("hacker");
  const { isLoading, isError, movie } = useFetch(query);

  const [favs, setFavs] = useState(getLS);

  useEffect(() => {
    localStorage.setItem("moviexa_favs", JSON.stringify(favs));
  }, [favs]);

  const isFav = useCallback(
    (imdbID) => favs.some((m) => m.imdbID === imdbID),
    [favs]
  );

  const toggleFav = useCallback((movieObj) => {
    setFavs((prev) => {
      const exists = prev.some((m) => m.imdbID === movieObj.imdbID);
      if (exists) return prev.filter((m) => m.imdbID !== movieObj.imdbID);
      return [movieObj, ...prev];
    });
  }, []);

  const value = useMemo(
    () => ({
      query,
      setQuery,
      movie,
      isLoading,
      isError,
      favs,
      toggleFav,
      isFav,
    }),
    [query, movie, isLoading, isError, favs, toggleFav, isFav]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

const useGlobalContext = () => useContext(AppContext);

export { AppContext, AppProvider, useGlobalContext };
