export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const maxPage = Math.min(totalPages, 500);

  return (
    <nav className="pagination-bar" aria-label="Results Pagination">
      <button
        type="button"
        className="btn btn-secondary"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        &larr; Prev
      </button>
      <span className="muted-text">
        Page <strong>{currentPage}</strong> of <strong>{maxPage}</strong>
      </span>
      <button
        type="button"
        className="btn btn-secondary"
        disabled={currentPage >= maxPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next &rarr;
      </button>
    </nav>
  );
}