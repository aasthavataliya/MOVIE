import { NavLink, Link } from 'react-router-dom';
import { useMovieStore } from '../context/MovieContext.jsx';

export default function Navbar() {
  const { favourites, bucketList, watchHistory } = useMovieStore();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-dot" />
          <span>Movie Explorer</span>
        </Link>

        <nav className="nav-links" aria-label="Main Navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Trending
          </NavLink>
          <NavLink to="/search" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Search
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          History ({watchHistory.length})
          </NavLink>
          <NavLink to="/recommendations" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          For You
          </NavLink>
          <NavLink to="/bucket-list" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Bucket List ({bucketList.length})
          </NavLink>
          <NavLink to="/personality" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Personality
          </NavLink>
          <NavLink to="/favourites" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Favourites ({favourites.length})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}