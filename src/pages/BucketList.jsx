import { Link } from 'react-router-dom';
import { getPosterUrl } from '../services/tmdbApi.js';
import { useMovieStore } from '../context/MovieContext.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function BucketList() {
  const {
    bucketList,
    toggleBucketList,
    updateBucketPriority,
    quickLogMovie,
  } = useMovieStore();

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Module 6 &bull; Must-Watch Queue</span>
          <h1>Movie Bucket List</h1>
          <p className="muted-text">
            Organize films you plan to watch next by priority and check them off into Watch History.
          </p>
        </div>
      </div>

      {bucketList.length === 0 ? (
        <div className="page-stack">
          <StatusBanner
            type="empty"
            title="Your Bucket List is Empty"
            message="Click '+ Bucket' on any movie card to queue films you want to watch."
          />
          <div className="center-row">
            <Link to="/search" className="btn btn-primary">
              Find Movies to Add
            </Link>
          </div>
        </div>
      ) : (
        <div className="movie-grid">
          {bucketList.map((movie) => (
            <article key={movie.id} className="card movie-card">
              <div className="poster-wrap">
                <img
                  src={getPosterUrl(movie.poster_path)}
                  alt={movie.title}
                  className="movie-poster"
                />
                <span className="rating-pill">{movie.priority} Priority</span>
              </div>

              <div className="movie-body">
                <h3 className="movie-title">{movie.title}</h3>

                <div className="form-group">
                  <label htmlFor={`prio-${movie.id}`}>Watch Priority</label>
                  <select
                    id={`prio-${movie.id}`}
                    className="input"
                    value={movie.priority || 'High'}
                    onChange={(e) => updateBucketPriority(movie.id, e.target.value)}
                  >
                    <option value="Must Watch">Must Watch Tonight</option>
                    <option value="High">High Priority</option>
                    <option value="Weekend">Weekend Chill</option>
                  </select>
                </div>

                <div className="card-btn-group">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm flex-1"
                    onClick={() => quickLogMovie(movie)}
                  >
                    ✓ Mark Watched
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => toggleBucketList(movie)}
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