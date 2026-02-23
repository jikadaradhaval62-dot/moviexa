import { useState, useEffect } from "react";

export const API_URL = `https://www.omdbapi.com/?apikey=22a7cc10`;

const useFetch = (termOrQuery) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState({ show: false, msg: "" });
  const [movie, setMovie] = useState(null); // ✅ can be ARRAY or OBJECT

  const getMovie = async (url) => {
    setIsLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "True") {
        setIsError({ show: false, msg: "" });

        // ✅ detail object (i=)
        if (data.imdbID) setMovie(data);
        // ✅ search list (s=)
        else setMovie(data.Search || []);
      } else {
        setMovie(null);
        setIsError({ show: true, msg: data.Error || "Movie not found" });
      }
    } catch {
      setMovie(null);
      setIsError({ show: true, msg: "Something went wrong" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      const q = String(termOrQuery || "").trim();

      if (!q) {
        setMovie(null);
        setIsError({ show: false, msg: "" });
        setIsLoading(false);
        return;
      }

      // ✅ if caller passes ?i=... OR &i=...
      if (q.startsWith("?") || q.startsWith("&")) {
        getMovie(`${API_URL}${q}`);
        return;
      }

      // ✅ normal search text
      getMovie(`${API_URL}&s=${encodeURIComponent(q)}`);
    }, 400);

    return () => clearTimeout(t);
  }, [termOrQuery]);

  return { isLoading, isError, movie };
};

export default useFetch;