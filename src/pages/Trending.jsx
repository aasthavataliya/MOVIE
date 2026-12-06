import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { fetchTrendingMovies, fetchGenres } from '../services/tmdbApi.js';
import { useMovieStore } from '../context/MovieContext.jsx';
import MovieCard from '../components/MovieCard.jsx';
import Pagination from '../components/Pagination.jsx';
import WatchGoalCounter from '../components/WatchGoalCounter.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function Trending() {
  const { watchHistory } = useMovieStore();
  const [timeWindow, setTimeWindow] = useState('week');
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchGenres(controller.signal)
      .then(setGenres)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchTrendingMovies(timeWindow, page, controller.signal)
      .then((data) => {
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [timeWindow, page, retry]);

  const genreMap = useMemo(
    () =>
      genres.reduce((acc, g) => {
        acc[g.id] = g.name;
        return acc;
      }, {}),
    [genres]
  );

  const handleWindowSwitch = (win) => {
    setTimeWindow(win);
    setPage(1);
  };

  return (
    <div className="page-stack">
      <section className="hero">
        <span className="badge">Module 1 &bull; Live TMDB Trending Feed</span>
        <h1>Trending Movies</h1>
        <p className="hero-subtitle">
          Discover what the world is watching right now, curate your Favourite Shelf,
          log your Watch History, and uncover your Movie Personality.
        </p>
        <div className="hero-actions">
          <div className="toggle-group">
            <button
              type="button"
              className={`btn btn-sm ${timeWindow === 'day' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleWindowSwitch('day')}
            >
              Trending Today
            </button>
            <button
              type="button"
              className={`btn btn-sm ${timeWindow === 'week' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleWindowSwitch('week')}
            >
              Trending This Week
            </button>
          </div>
          <Link to="/search" className="btn btn-accent-outline btn-sm">
            Search Full Catalogue &rarr;
          </Link>
        </div>
      </section>

      {loading && (
        <StatusBanner
          type="loading"
          title="Loading Trending Cinema"
          message="Fetching real-time trending titles from TMDB..."
        />
      )}

      {error && (
        <StatusBanner
          type="error"
          title="Unable to Load Trending Movies"
          message={error}
          onRetry={() => setRetry((r) => r + 1)}
        />
      )}

      {!loading && !error && (
        <>
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} genreMap={genreMap} />
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <WatchGoalCounter watchedCount={watchHistory.length} />
    </div>
  );
}