import useOmdb from "../useOmdb.js";

export default function MovieDetails({ id, onBack }) {
  const { data: m, error, loading } = useOmdb({ i: id, plot: "full" });

  return (
    <>
      <button onClick={onBack}>Back</button>
      {loading && <p role="status">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {m && (
        <article>
          <h1>{m.Title} ({m.Year})</h1>
          {m.Poster !== "N/A" && <img src={m.Poster} alt={m.Title} />}
          <p>{m.Plot}</p>
          <p>Genre: {m.Genre}</p>
          <p>Director: {m.Director}</p>
          <p>Actors: {m.Actors}</p>
          <p>IMDb rating: {m.imdbRating}</p>
          {m.Ratings?.map((r) => <p key={r.Source}>{r.Source}: {r.Value}</p>)}
        </article>
      )}
    </>
  );
}
