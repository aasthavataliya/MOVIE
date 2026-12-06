import { Routes, Route } from 'react-router-dom';
import { MovieProvider, useMovieStore } from './context/MovieContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Trending from './pages/Trending.jsx';
import Search from './pages/Search.jsx';
import MovieDetails from './pages/MovieDetails.jsx';
import WatchHistory from './pages/WatchHistory.jsx';
import Recommendations from './pages/Recommendations.jsx';
import BucketList from './pages/BucketList.jsx';
import MoviePersonality from './pages/MoviePersonality.jsx';
import FavouriteShelf from './pages/FavouriteShelf.jsx';
import NotFound from './pages/NotFound.jsx';
import './App.css';

function AppLayout() {
  const { toast } = useMovieStore();

  return (
    <div className="app-shell">
      <Navbar />

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}

      <main className="main-container">
        <Routes>
          <Route path="/" element={<Trending />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/history" element={<WatchHistory />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/bucket-list" element={<BucketList />} />
          <Route path="/personality" element={<MoviePersonality />} />
          <Route path="/favourites" element={<FavouriteShelf />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MovieProvider>
      <AppLayout />
    </MovieProvider>
  );
}