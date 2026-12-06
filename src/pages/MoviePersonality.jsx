import { useState, useEffect, useMemo } from 'react';
import { fetchGenres } from '../services/tmdbApi.js';
import { useMovieStore } from '../context/MovieContext.jsx';

const PERSONA_MAP = {
  'Science Fiction': {
    title: 'Cosmic Visionary',
    desc: 'You gravitate toward mind-bending worlds, futuristic tech, and big philosophical questions.',
  },
  Action: {
    title: 'Adrenaline Chaser',
    desc: 'High-stakes sequences, bold heroes, and fast-paced storytelling keep you glued to the screen.',
  },
  Drama: {
    title: 'Storyline Connoisseur',
    desc: 'You appreciate deep character arcs, emotional resonance, and award-caliber performances.',
  },
  Thriller: {
    title: 'Midnight Mystery Solver',
    desc: 'Plot twists, psychological tension, and suspenseful pacing are your ultimate cinema fuel.',
  },
  Comedy: {
    title: 'Feel-Good Optimist',
    desc: 'Sharp wit, memorable banter, and uplifting stories make movie night your favorite escape.',
  },
  Animation: {
    title: 'Imaginative Dreamer',
    desc: 'You value visual artistry, expressive world-building, and timeless storytelling across all ages.',
  },
};

export default function MoviePersonality() {
  const { watchHistory, favourites, bucketList } = useMovieStore();
  const [genres, setGenres] = useState([]);
  const [selectedMood, setSelectedMood] = useState('Science Fiction');

  useEffect(() => {
    const controller = new AbortController();
    fetchGenres(controller.signal)
      .then(setGenres)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const genreBreakdown = useMemo(() => {
    const nameMap = genres.reduce((acc, g) => {
      acc[g.id] = g.name;
      return acc;
    }, {});

    const counts = {};
    const allItems = [...favourites, ...watchHistory, ...bucketList];
    allItems.forEach((item) => {
      (item.genre_ids || []).forEach((gid) => {
        const gName = nameMap[gid];
        if (gName) counts[gName] = (counts[gName] || 0) + 1;
      });
    });

    const sorted = Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const max = sorted[0]?.count || 1;
    return sorted.map((item) => ({
      ...item,
      percent: Math.round((item.count / max) * 100),
    }));
  }, [genres, favourites, watchHistory, bucketList]);

  const avgRating = useMemo(() => {
    if (watchHistory.length === 0) return 'N/A';
    const sum = watchHistory.reduce((acc, item) => acc + Number(item.userRating || 0), 0);
    return (sum / watchHistory.length).toFixed(1);
  }, [watchHistory]);

  const topGenre = genreBreakdown[0]?.name || selectedMood;
  const activePersona = PERSONA_MAP[topGenre] || {
    title: `${topGenre} Enthusiast`,
    desc: `Your saved shelf and watch logs show a strong passion for ${topGenre} cinema.`,
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Module 7 &bull; Dynamic Taste Profile</span>
          <h1>My Movie Personality</h1>
          <p className="muted-text">
            Computed automatically from your Watch History, Favourite Shelf, and Bucket List.
          </p>
        </div>
      </div>

      <section className="card persona-hero">
        <span className="badge">Your Cinephile Archetype</span>
        <h2>{activePersona.title}</h2>
        <p className="hero-subtitle">{activePersona.desc}</p>

        <div className="stats-strip" style={{ width: '100%', marginTop: '0.75rem' }}>
          <div className="stat-tile">
            <span className="muted-text">Movies Watched</span>
            <strong>{watchHistory.length}</strong>
          </div>
          <div className="stat-tile">
            <span className="muted-text">Est. Watch Time</span>
            <strong>{(watchHistory.length * 2.1).toFixed(1)} hrs</strong>
          </div>
          <div className="stat-tile">
            <span className="muted-text">Avg Personal Rating</span>
            <strong>{avgRating}</strong>
          </div>
          <div className="stat-tile">
            <span className="muted-text">Favourite Shelf</span>
            <strong>{favourites.length}</strong>
          </div>
        </div>
      </section>

      <div className="split-layout">
        <section className="card">
          <h3>Top Genre Affinity</h3>
          {genreBreakdown.length === 0 ? (
            <p className="muted-text" style={{ marginTop: '0.75rem' }}>
              Add movies to your Favourites, Bucket List, or Watch History to populate your live genre chart.
            </p>
          ) : (
            <div className="affinity-list">
              {genreBreakdown.map((g) => (
                <div key={g.name} className="affinity-row">
                  <div className="affinity-labels">
                    <strong>{g.name}</strong>
                    <span className="muted-text">{g.count} titles</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${g.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card">
          <h3>Interactive Mood Preview</h3>
          <p className="muted-text" style={{ margin: '0.5rem 0 1rem' }}>
            Explore different cinema archetypes by selecting a mood below:
          </p>
          <div className="tag-row">
            {Object.keys(PERSONA_MAP).map((genreKey) => (
              <button
                key={genreKey}
                type="button"
                className={`btn btn-sm ${
                  selectedMood === genreKey ? 'btn-primary' : 'btn-secondary'
                }`}
                onClick={() => setSelectedMood(genreKey)}
              >
                {genreKey}
              </button>
            ))}
          </div>
          <div className="mood-preview-box">
            <strong>{PERSONA_MAP[selectedMood].title}</strong>
            <p className="muted-text">{PERSONA_MAP[selectedMood].desc}</p>
          </div>
        </section>
      </div>
    </div>
  );
}