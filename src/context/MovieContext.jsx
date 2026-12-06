import { createContext, useContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [favourites, setFavourites] = useLocalStorage('me_favourites_v1', []);
  const [bucketList, setBucketList] = useLocalStorage('me_bucketlist_v1', []);
  const [watchHistory, setWatchHistory] = useLocalStorage('me_history_v1', []);
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const toggleFavourite = (movie) => {
    setFavourites((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      if (exists) {
        notify(`Removed "${movie.title}" from Favourite Shelf`);
        return prev.filter((m) => m.id !== movie.id);
      }
      notify(`Added "${movie.title}" to Favourite Shelf`);
      return [{ ...movie, savedAt: new Date().toISOString() }, ...prev];
    });
  };

  const toggleBucketList = (movie, priority = 'High') => {
    setBucketList((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      if (exists) {
        notify(`Removed "${movie.title}" from Bucket List`);
        return prev.filter((m) => m.id !== movie.id);
      }
      notify(`Added "${movie.title}" to Bucket List`);
      return [{ ...movie, priority, addedAt: new Date().toISOString() }, ...prev];
    });
  };

  const updateBucketPriority = (movieId, priority) => {
    setBucketList((prev) =>
      prev.map((m) => (m.id === movieId ? { ...m, priority } : m))
    );
  };

  const addWatchHistoryEntry = (entry) => {
    setWatchHistory((prev) => [
      {
        id: entry.id || Date.now(),
        movieId: entry.movieId || null,
        title: entry.title,
        poster_path: entry.poster_path || null,
        genre_ids: entry.genre_ids || [],
        watchedDate: entry.watchedDate,
        userRating: Number(entry.userRating),
        notes: entry.notes,
      },
      ...prev,
    ]);
    // Automatically remove from Bucket List if it was queued there
    if (entry.movieId) {
      setBucketList((prev) => prev.filter((m) => m.id !== entry.movieId));
    }
    notify(`Logged "${entry.title}" to Watch History`);
  };

  const removeWatchHistoryEntry = (entryId) => {
    setWatchHistory((prev) => prev.filter((item) => item.id !== entryId));
    notify('Removed entry from Watch History');
  };

  const quickLogMovie = (movie) => {
    const today = new Date().toISOString().split('T')[0];
    addWatchHistoryEntry({
      id: Date.now(),
      movieId: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      genre_ids: movie.genre_ids || [],
      watchedDate: today,
      userRating: movie.vote_average ? Math.max(1, Math.round(movie.vote_average)) : 8,
      notes: 'Quick-logged from Movie Explorer catalogue.',
    });
  };

  return (
    <MovieContext.Provider
      value={{
        favourites,
        toggleFavourite,
        bucketList,
        toggleBucketList,
        updateBucketPriority,
        watchHistory,
        addWatchHistoryEntry,
        removeWatchHistoryEntry,
        quickLogMovie,
        toast,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export function useMovieStore() {
  const ctx = useContext(MovieContext);
  if (!ctx) throw new Error('useMovieStore must be used inside MovieProvider');
  return ctx;
}