import { useState } from 'react';

export default function WatchGoalCounter({ watchedCount }) {
  const [target, setTarget] = useState(10);

  const increment = () => setTarget((prev) => Math.min(prev + 1, 50));
  const decrement = () => setTarget((prev) => Math.max(prev - 1, 1));
  const reset = () => setTarget(10);

  const pct = Math.min(Math.round((watchedCount / target) * 100), 100);

  return (
    <section className="card counter-card">
      <div className="counter-top">
        <div>
          <span className="badge">useState Cinema Goal Tracker</span>
          <h3>Semester Movie Watch Target</h3>
          <p className="muted-text">
            Adjust your watch goal and track how many films you have logged in Watch History.
          </p>
        </div>
        <div className="goal-box">
          <span>Completed</span>
          <strong>
            {watchedCount} / {target} ({pct}%)
          </strong>
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="counter-controls">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={decrement}
          disabled={target <= 1}
        >
          &minus;
        </button>
        <span className="counter-val">{target} Movies</span>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={increment}
          disabled={target >= 50}
        >
          +
        </button>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  );
}