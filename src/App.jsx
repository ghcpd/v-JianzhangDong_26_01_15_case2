import React, { useMemo, useState } from 'react';

const statusOptions = ['Watched', 'Want to Watch'];

const seedMovies = [
  {
    id: 'mv-001',
    title: 'Arrival',
    genre: 'Sci-Fi',
    rating: 9,
    status: 'Watched',
    addedAt: '2024-12-02',
  },
  {
    id: 'mv-002',
    title: 'The Grand Budapest Hotel',
    genre: 'Comedy',
    rating: 8,
    status: 'Watched',
    addedAt: '2024-11-18',
  },
  {
    id: 'mv-003',
    title: 'Past Lives',
    genre: 'Drama',
    rating: 9,
    status: 'Want to Watch',
    addedAt: '2024-12-28',
  },
];

function App() {
  const [movies, setMovies] = useState(seedMovies);
  const [form, setForm] = useState({ title: '', genre: '', rating: '', status: statusOptions[0] });
  const [editingId, setEditingId] = useState(null);

  const stats = useMemo(() => {
    const total = movies.length;
    const watched = movies.filter((m) => m.status === 'Watched');
    const want = movies.filter((m) => m.status === 'Want to Watch');
    const avg = watched.length
      ? (watched.reduce((sum, m) => sum + Number(m.rating || 0), 0) / watched.length).toFixed(1)
      : '—';

    return {
      total,
      watched: watched.length,
      want: want.length,
      averageRating: avg,
      completion: total ? Math.round((watched.length / total) * 100) : 0,
    };
  }, [movies]);

  const sortedMovies = useMemo(
    () => [...movies].sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt)),
    [movies]
  );

  const resetForm = () => {
    setForm({ title: '', genre: '', rating: '', status: statusOptions[0] });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.genre) return;

    const ratingNumber = form.rating === '' ? '' : Number(form.rating);
    const nextMovie = {
      title: form.title.trim(),
      genre: form.genre.trim(),
      rating: ratingNumber === '' ? '' : Math.min(Math.max(ratingNumber, 0), 10),
      status: form.status,
    };

    if (editingId) {
      setMovies((prev) => prev.map((m) => (m.id === editingId ? { ...m, ...nextMovie } : m)));
    } else {
      setMovies((prev) => [
        ...prev,
        {
          ...nextMovie,
          id: crypto.randomUUID(),
          addedAt: new Date().toISOString().slice(0, 10),
        },
      ]);
    }

    resetForm();
  };

  const handleEdit = (movie) => {
    setForm({
      title: movie.title,
      genre: movie.genre,
      rating: movie.rating,
      status: movie.status,
    });
    setEditingId(movie.id);
  };

  const handleDelete = (id) => {
    setMovies((prev) => prev.filter((m) => m.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <div className="hero__overlay" />
        <div className="hero__content">
          <div>
            <p className="eyebrow">Local Movie Collection</p>
            <h1>Watch History Dashboard</h1>
            <p className="lede">
              Track the films you love, log what is next in queue, and spot your viewing patterns at a glance.
            </p>
          </div>
          <div className="hero__badge">Cinematic Mode</div>
        </div>
      </header>

      <main className="shell">
        <section className="grid stats">
          <StatCard label="Total Movies" value={stats.total} accent="primary" />
          <StatCard label="Watched" value={stats.watched} accent="success" />
          <StatCard label="Want to Watch" value={stats.want} accent="muted" />
          <StatCard label="Average Rating" value={stats.averageRating} accent="gold" />
          <div className="stat-long">
            <div className="stat-long__head">
              <div>
                <p className="eyebrow">Progress</p>
                <h3>Watch-through completion</h3>
              </div>
              <p className="stat-long__value">{stats.completion}%</p>
            </div>
            <div className="progress">
              <div className="progress__fill" style={{ width: `${stats.completion}%` }} />
            </div>
            <div className="stat-long__legend">
              <span className="dot dot--primary" />Watched
              <span className="dot dot--muted" />Want to Watch
            </div>
          </div>
        </section>

        <section className="panels">
          <div className="panel">
            <div className="panel__head">
              <div>
                <p className="eyebrow">Manage</p>
                <h2>{editingId ? 'Edit Movie Details' : 'Add a Movie'}</h2>
              </div>
              {editingId && (
                <button className="ghost" onClick={resetForm}>
                  Cancel edit
                </button>
              )}
            </div>
            <form className="form" onSubmit={handleSubmit}>
              <label className="field">
                <span>Title</span>
                <input
                  type="text"
                  placeholder="e.g., Inception"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </label>
              <label className="field">
                <span>Genre</span>
                <input
                  type="text"
                  placeholder="e.g., Sci-Fi"
                  value={form.genre}
                  onChange={(e) => setForm({ ...form, genre: e.target.value })}
                  required
                />
              </label>
              <label className="field">
                <span>Personal Rating (0-10)</span>
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.5"
                  placeholder="8.5"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                />
              </label>
              <label className="field">
                <span>Watch Status</span>
                <div className="segmented">
                  {statusOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`segment ${form.status === option ? 'is-active' : ''}`}
                      onClick={() => setForm({ ...form, status: option })}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </label>
              <button className="primary" type="submit">
                {editingId ? 'Save Changes' : 'Add Movie'}
              </button>
            </form>
          </div>

          <div className="panel">
            <div className="panel__head">
              <div>
                <p className="eyebrow">Library</p>
                <h2>Movie List</h2>
              </div>
              <span className="pill">Chronological</span>
            </div>

            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Genre</th>
                    <th className="numeric">Rating</th>
                    <th>Status</th>
                    <th>Date Added</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedMovies.map((movie) => (
                    <tr key={movie.id}>
                      <td>
                        <div className="title-cell">
                          <span className="title-cell__title">{movie.title}</span>
                          <span className="title-cell__meta">ID {movie.id.slice(0, 6)}</span>
                        </div>
                      </td>
                      <td>{movie.genre}</td>
                      <td className="numeric">{movie.rating === '' ? '—' : movie.rating}</td>
                      <td>
                        <span className={`status status--${movie.status === 'Watched' ? 'done' : 'pending'}`}>
                          {movie.status}
                        </span>
                      </td>
                      <td>{movie.addedAt}</td>
                      <td>
                        <div className="actions">
                          <button className="ghost" onClick={() => handleEdit(movie)}>
                            Edit
                          </button>
                          <button className="text" onClick={() => handleDelete(movie.id)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {sortedMovies.length === 0 && (
                    <tr>
                      <td colSpan="6" className="empty">
                        No movies yet. Add your first pick to start the dashboard.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className={`stat stat--${accent}`}>
      <p className="eyebrow">{label}</p>
      <h3>{value}</h3>
    </div>
  );
}

export default App;
