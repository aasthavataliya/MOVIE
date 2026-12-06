import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchMovieDetails, getPosterUrl } from '../services/tmdbApi.js';
import { useMovieStore } from '../context/MovieContext.jsx';
import MovieCard from '../components/MovieCard.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function MovieDetails() {
  const { id } = useParams();
  const {
    favourites,
    toggleFavourite,
    bucketList,
    toggleBucketList,
    quickLogMovie,
  } = useMovieStore();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchMovieDetails(id, controller.signal)
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <StatusBanner
        type="loading"
        title="Loading Movie Details"
        message="Fetching synopsis, cast, and similar recommendations..."
      />
    );
  }

  if (error || !movie) {
    return (
      <div className="page-stack">
        <Link to="/" className="accent-link">&larr; Back to Trending</Link>
        <StatusBanner type="error" title="Movie Not Found" message={error} />
      </div>
    );
  }

  const normalized = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    overview: movie.overview,
    genre_ids: (movie.genres || []).map((g) => g.id),
  };

  const isFav = favourites.some((m) => m.id === movie.id);
  const isBucket = bucketList.some((m) => m.id === movie.id);
  const cast = (movie.credits?.cast || []).slice(0, 6);
  const related = (movie.recommendations?.results || []).slice(0, 4);

  return (
    <div className="page-stack">
      <Link to="/" className="accent-link">&larr; Back to Trending</Link>

      <article className="card detail-grid">
        <img
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          className="detail-poster"
        />

        <div className="detail-info">
          <div className="detail-header">
            <div>
              <span className="badge">Module 3 &bull; ★ {movie.vote_average?.toFixed(1)} / 10</span>
              <h1>{movie.title}</h1>
              {movie.tagline && <p className="tagline">&ldquo;{movie.tagline}&rdquo;</p>}
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className={`btn btn-sm ${isFav ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => toggleFavourite(normalized)}
            >
              {isFav ? '♥ In Favourite Shelf' : '♡ Add to Favourites'}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${isBucket ? 'btn-accent-outline' : 'btn-secondary'}`}
              onClick={() => toggleBucketList(normalized)}
            >
              {isBucket ? '✓ In Bucket List' : '+ Add to Bucket List'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => quickLogMovie(normalized)}
            >
              + Log to Watch History
            </button>
          </div>

          <div className="meta-row">
            <span><strong>Release:</strong> {movie.release_date || 'N/A'}</span>
            <span><strong>Runtime:</strong> {movie.runtime ? `${movie.runtime} mins` : 'N/A'}</span>
            <span><strong>Status:</strong> {movie.status}</span>
          </div>

          <div className="tag-row">
            {(movie.genres || []).map((g) => (
              <span key={g.id} className="badge">
                {g.name}
              </span>
            ))}
          </div>

          <div>
            <h3>Synopsis</h3>
            <p className="muted-text">{movie.overview || 'No synopsis available.'}</p>
          </div>

          {cast.length > 0 && (
            <div>
              <h3>Featured Cast</h3>
              <div className="cast-grid">
                {cast.map((person) => (
                  <div key={person.cast_id || person.id} className="cast-card">
                    <strong>{person.name}</strong>
                    <span className="muted-text">{person.character}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="page-stack">
          <h2>Recommended Because You Viewed {movie.title}</h2>
          <div className="movie-grid">
            {related.map((rec) => (
              <MovieCard key={rec.id} movie={rec} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}