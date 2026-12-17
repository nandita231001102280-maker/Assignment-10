import { useEffect, useState } from "react";
import useOmdb from "./useOmdb.js";
import MovieCard from "./components/MovieCard.jsx";
import MovieDetails from "./components/MovieDetails.jsx";

function load() {
  try {
    return JSON.parse(localStorage.getItem("favourites")) ?? [];
  } catch {
    return [];
  }
}

export default function App() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState({ term: "", page: 1 });
  const [selected, setSelected] = useState(null);
  const [favourites, setFavourites] = useState(load);
  const [showFavourites, setShowFavourites] = useState(false);

  useEffect(() => localStorage.setItem("favourites", JSON.stringify(favourites)), [favourites]);

  // Debounce: search only after typing stops for 500 ms
  useEffect(() => {
    const timer = setTimeout(() => {
      const term = text.trim();
      setSearch((s) => (s.term === term ? s : { term, page: 1 }));
    }, 500);
    return () => clearTimeout(timer);
  }, [text]);

  const { data, error, loading } = useOmdb(search.term ? { s: search.term, page: search.page } : null);
  const movies = showFavourites ? favourites : data?.Search ?? [];
  const pages = Math.min(100, Math.ceil((data?.totalResults ?? 0) / 10));
  const isFavourite = (id) => favourites.some((f) => f.imdbID === id);
  const toggle = (movie) =>
    setFavourites((list) =>
      list.some((f) => f.imdbID === movie.imdbID) ? list.filter((f) => f.imdbID !== movie.imdbID) : [...list, movie]
    );

  if (selected) {
    return (
      <main>
        <MovieDetails id={selected} onBack={() => setSelected(null)} />
      </main>
    );
  }

  return (
    <main>
      <h1>Movie Search</h1>
      <button onClick={() => setShowFavourites(!showFavourites)}>
        {showFavourites ? "Back to search" : `Favourites (${favourites.length})`}
      </button>
      {!showFavourites && (
        <>
          <input aria-label="Search movies" placeholder="Type a movie name" value={text} onChange={(e) => setText(e.target.value)} />
          {loading && <p role="status">Loading...</p>}
          {error && <p className="error">{error}</p>}
        </>
      )}
      {showFavourites && favourites.length === 0 && <p>No favourites yet.</p>}
      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} favourite={isFavourite(m.imdbID)} onOpen={() => setSelected(m.imdbID)} onToggle={() => toggle(m)} />
        ))}
      </div>
      {!showFavourites && pages > 1 && (
        <p>
          <button disabled={search.page === 1} onClick={() => setSearch({ ...search, page: search.page - 1 })}>Previous</button>
          {" "}Page {search.page} of {pages}{" "}
          <button disabled={search.page === pages} onClick={() => setSearch({ ...search, page: search.page + 1 })}>Next</button>
        </p>
      )}
    </main>
  );
}
