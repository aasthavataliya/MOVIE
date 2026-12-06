import { useState, useEffect, useMemo } from 'react';
import { searchMovies, fetchTrendingMovies, fetchGenres } from '../services/tmdbApi.js';
import SearchFilterBar from '../components/SearchFilterBar.jsx';
import MovieCard from '../components/MovieCard.jsx';
import Pagination from '../components/Pagination.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function Search() {
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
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

    const timer = setTimeout(() => {
      const trimmed = query.trim();
      const request = trimmed
        ? searchMovies(trimmed, page, controller.signal)
        : fetchTrendingMovies('week', page, controller.signal);

      request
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
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, page, retry]);

  const genreMap = useMemo(
    () =>
      genres.reduce((acc, g) => {
        acc[g.id] = g.name;
        return acc;
      }, {}),
    [genres]
  );

  const filteredMovies = useMemo(() => {
    return movies
      .filter((m) =>
        selectedGenre === 'all'
          ? true
          : (m.genre_ids || []).includes(Number(selectedGenre))
      )
      .sort((a, b) => {
        if (sortBy === 'rating') return (b.vote_average || 0) - (a.vote_average || 0);
        if (sortBy === 'newest') {
          return (b.release_date || '').localeCompare(a.release_date || '');
        }
        return (b.popularity || 0) - (a.popularity || 0);
      });
  }, [movies, selectedGenre, sortBy]);

  const handleQueryChange = (val) => {
    setQuery(val);
    setPage(1);
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Module 2 &bull; Live Catalogue Search</span>
          <h1>Movie Search</h1>
          <p className="muted-text">
            Search TMDB in real time and filter by genre or release year.
          </p>
        </div>
      </div>

      <SearchFilterBar
        query={query}
        onQueryChange={handleQueryChange}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        genres={genres}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && (
        <StatusBanner
          type="loading"
          title="Searching Movies"
          message="Querying TMDB database..."
        />
      )}

      {error && (
        <StatusBanner
          type="error"
          title="Search Error"
          message={error}
          onRetry={() => setRetry((r) => r + 1)}
        />
      )}

      {!loading && !error && filteredMovies.length === 0 && (
        <StatusBanner
          type="empty"
          title="No Matching Movies"
          message="Try a different keyword or select 'All Genres'."
        />
      )}

      {!loading && !error && filteredMovies.length > 0 && (
        <>
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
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
    </div>
  );
}