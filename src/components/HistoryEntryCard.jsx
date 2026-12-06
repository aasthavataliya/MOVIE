import { Link } from 'react-router-dom';

export default function HistoryEntryCard({ entry, onRemove }) {
  return (
    <article className="history-item">
      <div className="history-top">
        <div>
          <h4>
            {entry.movieId ? (
              <Link to={`/movie/${entry.movieId}`} className="accent-link">
                {entry.title}
              </Link>
            ) : (
              entry.title
            )}
          </h4>
          <p className="muted-text">Watched on {entry.watchedDate}</p>
        </div>
        <span className="badge">★ {entry.userRating} / 10</span>
      </div>
      <p className="history-notes">{entry.notes}</p>
      <div className="history-footer">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onRemove(entry.id)}
        >
          Remove Entry
        </button>
      </div>
    </article>
  );
}