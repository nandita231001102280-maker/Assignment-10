export default function MovieCard({ movie, favourite, onOpen, onToggle }) {
  return (
    <article>
      {movie.Poster !== "N/A" ? <img src={movie.Poster} alt={movie.Title} /> : <p>No poster</p>}
      <h2>{movie.Title}</h2>
      <p>{movie.Year}</p>
      <button onClick={onOpen}>Details</button>
      <button onClick={onToggle}>{favourite ? "Remove favourite" : "Add to favourites"}</button>
    </article>
  );
}
