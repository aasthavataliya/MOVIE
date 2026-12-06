import { Link } from 'react-router-dom';
import { getPosterUrl } from '../services/tmdbApi.js';
import { useMovieStore } from '../context/MovieContext.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function FavouriteShelf() {
  const { favourites, toggleFavourite } = useMovieStore();

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Module 8 &bull; Curated All-Time Collection</span>
          <h1>Favourite Movie Shelf</h1>
          <p className="muted-text">
            Your permanent hall-of-fame shelf persisted in localStorage.
          </p>
        </div>
      </div>

      {favourites.length === 0 ? (
        <div className="page-stack">
          <StatusBanner
            type="empty"
            title="Your Favourite Shelf is Empty"
            message="Click '♡ Fav' on any movie card to display your all-time favourites here."
          />
          <div className="center-row">
            <Link to="/" className="btn btn-primary">
              Browse Trending Movies
            </Link>
          </div>
        </div>
      ) : (
        <div className="movie-grid">
          {favourites.map((movie, index) => (
            <article key={movie.id} className="card movie-card">
              <div className="poster-wrap">
                <img
                  src={getPosterUrl(movie.poster_path)}
                  alt={movie.title}
                  className="movie-poster"
                />
                <span className="rating-pill">Shelf #{index + 1}</span>
              </div>

              <div className="movie-body">
                <h3 className="movie-title">{movie.title}</h3>
                <p className="muted-text">
                  TMDB Rating: ★ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                </p>

                <div className="card-btn-group">
                  <Link to={`/movie/${movie.id}`} className="btn btn-primary btn-sm flex-1">
                    Open Details
                  </Link>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => toggleFavourite(movie)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}