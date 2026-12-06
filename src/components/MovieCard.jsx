import { Link } from 'react-router-dom';
import { getPosterUrl } from '../services/tmdbApi.js';
import { useMovieStore } from '../context/MovieContext.jsx';

export default function MovieCard({ movie, genreMap = {} }) {
  const {
    favourites,
    toggleFavourite,
    bucketList,
    toggleBucketList,
    quickLogMovie,
  } = useMovieStore();

  const isFav = favourites.some((m) => m.id === movie.id);
  const isBucket = bucketList.some((m) => m.id === movie.id);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'TBA';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  const tags = (movie.genre_ids || [])
    .slice(0, 2)
    .map((id) => genreMap[id])
    .filter(Boolean);

  return (
    <article className="card movie-card">
      <div className="poster-wrap">
        <img
          src={getPosterUrl(movie.poster_path)}
          alt={`${movie.title} poster`}
          className="movie-poster"
          loading="lazy"
        />
        <span className="rating-pill">★ {rating}</span>
        <button
          type="button"
          className={`fav-chip ${isFav ? 'active' : ''}`}
          onClick={() => toggleFavourite(movie)}
          title="Add to Favourite Shelf"
        >
          {isFav ? '♥ Fav' : '♡ Fav'}
        </button>
      </div>

      <div className="movie-body">
        <div className="movie-meta">
          <span className="muted-text">{year}</span>
          <div className="tag-row">
            {tags.map((t) => (
              <span key={t} className="badge">
                {t}
              </span>
            ))}
          </div>
        </div>

        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-desc">
          {movie.overview
            ? `${movie.overview.slice(0, 90)}...`
            : 'Click Details to view full synopsis and recommendations.'}
        </p>

        <div className="card-btn-group">
          <Link to={`/movie/${movie.id}`} className="btn btn-primary btn-sm flex-1">
            Details
          </Link>
          <button
            type="button"
            className={`btn btn-sm ${isBucket ? 'btn-accent-outline' : 'btn-secondary'}`}
            onClick={() => toggleBucketList(movie)}
          >
            {isBucket ? '✓ Bucket' : '+ Bucket'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => quickLogMovie(movie)}
            title="Log to Watch History"
          >
            + Watched
          </button>
        </div>
      </div>
    </article>
  );
}