export default function SearchFilterBar({
  query,
  onQueryChange,
  selectedGenre,
  onGenreChange,
  genres,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="filter-bar card">
      <div className="filter-group filter-grow">
        <label htmlFor="searchQuery">Search Movie Title</label>
        <input
          id="searchQuery"
          type="text"
          className="input"
          placeholder="Search Interstellar, Dune, Inception, Oppenheimer..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="genreFilter">Filter by Genre</label>
        <select
          id="genreFilter"
          className="input"
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
        >
          <option value="all">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sortFilter">Sort Results</label>
        <select
          id="sortFilter"
          className="input"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="popularity">Most Popular</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Newest First</option>
        </select>
      </div>
    </div>
  );
}