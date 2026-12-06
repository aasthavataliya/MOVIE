import { useState, useEffect, useMemo } from 'react';
import { fetchMovieRecommendations, fetchGenres } from '../services/tmdbApi.js';
import { useMovieStore } from '../context/MovieContext.jsx';
import MovieCard from '../components/MovieCard.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function Recommendations() {
  const { favourites, watchHistory } = useMovieStore();

  const seedMovies = useMemo(() => {
    const fromHistory = watchHistory
      .filter((h) => h.movieId)
      .map((h) => ({ id: h.movieId, title: h.title }));
    const combined = [...favourites, ...fromHistory];
    const seen = new Set();
    return combined.filter((m) => {
      if (seen.has(m.id)) return false;
      seen.add(m.id);
      return true;
    });
  }, [favourites, watchHistory]);

  const [selectedSeedId, setSelectedSeedId] = useState('');
  const [recs, setRecs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const activeSeed = useMemo(() => {
    if (seedMovies.length === 0) return null;
    return seedMovies.find((m) => String(m.id) === String(selectedSeedId)) || seedMovies[0];
  }, [seedMovies, selectedSeedId]);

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

    fetchMovieRecommendations(activeSeed?.id || null, controller.signal)
      .then((results) => {
        setRecs(results.slice(0, 12));
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [activeSeed]);

  const genreMap = useMemo(
    () =>
      genres.reduce((acc, g) => {
        acc[g.id] = g.name;
        return acc;
      }, {}),
    [genres]
  );

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Module 5 &bull; Smart Discovery</span>
          <h1>Movie Recommendations</h1>
          <p className="muted-text">
            {activeSeed
              ? `Tailored picks inspired by "${activeSeed.title}" from your shelf.`
              : 'Top-rated cinema picks. Add a movie to Favourites or Watch History for personalized matches!'}
          </p>
        </div>

        {seedMovies.length > 0 && (
          <div className="filter-group">
            <label htmlFor="seedSelect">Base Recommendations On</label>
            <select
              id="seedSelect"
              className="input"
              value={activeSeed?.id || ''}
              onChange={(e) => setSelectedSeedId(e.target.value)}
            >
              {seedMovies.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading && (
        <StatusBanner
          type="loading"
          title="Generating Recommendations"
          message="Analyzing similar titles and audience ratings..."
        />
      )}

      {error && (
        <StatusBanner type="error" title="Recommendation Error" message={error} />
      )}

      {!loading && !error && recs.length > 0 && (
        <div className="movie-grid">
          {recs.map((movie) => (
            <MovieCard key={movie.id} movie={movie} genreMap={genreMap} />
          ))}
        </div>
      )}
    </div>
  );
}