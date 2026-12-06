import { useState } from 'react';
import { useMovieStore } from '../context/MovieContext.jsx';
import HistoryEntryCard from '../components/HistoryEntryCard.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

const INITIAL_FORM = {
  title: '',
  watchedDate: new Date().toISOString().split('T')[0],
  userRating: '',
  notes: '',
};

export default function WatchHistory() {
  const { watchHistory, addWatchHistoryEntry, removeWatchHistoryEntry } = useMovieStore();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const nextErrors = {};
    if (!values.title.trim() || values.title.trim().length < 2) {
      nextErrors.title = 'Enter a valid movie title (at least 2 characters).';
    }
    if (!values.watchedDate) {
      nextErrors.watchedDate = 'Select the date you watched the movie.';
    }
    const rating = Number(values.userRating);
    if (values.userRating === '' || rating < 1 || rating > 10) {
      nextErrors.userRating = 'Rating must be a number between 1 and 10.';
    }
    if (!values.notes.trim() || values.notes.trim().length < 10) {
      nextErrors.notes = 'Write a short takeaway (minimum 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addWatchHistoryEntry(formData);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Module 4 &bull; Personal Watch Log</span>
          <h1>Watch History</h1>
          <p className="muted-text">
            Log movies you have watched with personal ratings and notes, or quick-log directly from any movie card.
          </p>
        </div>
      </div>

      <div className="split-layout">
        <form className="card form-card" onSubmit={handleSubmit} noValidate>
          <h3>Log a Watched Movie</h3>

          <div className="form-group">
            <label htmlFor="title">Movie Title *</label>
            <input
              id="title"
              name="title"
              type="text"
              className={`input ${errors.title ? 'input-error' : ''}`}
              placeholder="e.g. Inception"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="watchedDate">Date Watched *</label>
              <input
                id="watchedDate"
                name="watchedDate"
                type="date"
                className={`input ${errors.watchedDate ? 'input-error' : ''}`}
                value={formData.watchedDate}
                onChange={handleChange}
              />
              {errors.watchedDate && <span className="error-text">{errors.watchedDate}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="userRating">Your Rating (1–10) *</label>
              <input
                id="userRating"
                name="userRating"
                type="number"
                min="1"
                max="10"
                step="0.5"
                className={`input ${errors.userRating ? 'input-error' : ''}`}
                placeholder="9"
                value={formData.userRating}
                onChange={handleChange}
              />
              {errors.userRating && <span className="error-text">{errors.userRating}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Review / Memory Note (min 10 chars) *</label>
            <textarea
              id="notes"
              name="notes"
              rows="3"
              className={`input ${errors.notes ? 'input-error' : ''}`}
              placeholder="What did you think about the pacing, ending, or soundtrack?"
              value={formData.notes}
              onChange={handleChange}
            />
            {errors.notes && <span className="error-text">{errors.notes}</span>}
          </div>

          <button type="submit" className="btn btn-primary full-width">
            Save to Watch History
          </button>
        </form>

        <section className="card">
          <h3>Logged Movies ({watchHistory.length})</h3>
          {watchHistory.length === 0 ? (
            <div style={{ marginTop: '1rem' }}>
              <StatusBanner
                type="empty"
                title="No Watch History Yet"
                message="Use the form on the left or click '+ Watched' on any movie card."
              />
            </div>
          ) : (
            <div className="history-list">
              {watchHistory.map((entry) => (
                <HistoryEntryCard
                  key={entry.id}
                  entry={entry}
                  onRemove={removeWatchHistoryEntry}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}