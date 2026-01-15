import React, { useState, useEffect } from 'react';

/**
 * MovieForm Component
 * 
 * Handles both adding new movies and editing existing movie records.
 * 
 * Features:
 * - Add new movie with title, genre, rating (1-5), and watch status
 * - Edit existing movie information
 * - Form validation to ensure required fields are filled
 * - Clear separation between add and edit modes
 * 
 * Visual Design:
 * - Cinematic form styling with warm brown borders
 * - Gold accent buttons for primary actions
 * - Clean input fields with proper spacing (16px)
 * - Responsive layout with proper alignment
 * - Visual feedback for selected ratings (star display)
 * 
 * Props:
 * - editingMovie: Movie object to edit (null when adding new)
 * - onAddMovie: Callback function to add new movie
 * - onUpdateMovie: Callback function to update existing movie
 * - onCancelEdit: Callback function to cancel edit mode
 */
const MovieForm = ({ editingMovie, onAddMovie, onUpdateMovie, onCancelEdit }) => {
  // Form state management
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState('Want to Watch');

  // Popular movie genres for dropdown
  const genres = [
    'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 
    'Documentary', 'Drama', 'Fantasy', 'Horror', 'Mystery', 
    'Romance', 'Sci-Fi', 'Thriller', 'Western', 'Other'
  ];

  // Populate form when editing a movie
  useEffect(() => {
    if (editingMovie) {
      setTitle(editingMovie.title);
      setGenre(editingMovie.genre);
      setRating(editingMovie.rating);
      setStatus(editingMovie.status);
    }
  }, [editingMovie]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!title.trim()) {
      alert('Please enter a movie title');
      return;
    }
    if (!genre) {
      alert('Please select a genre');
      return;
    }

    // Create movie object
    const movieData = {
      title: title.trim(),
      genre,
      rating: parseInt(rating),
      status,
      dateAdded: editingMovie ? editingMovie.dateAdded : new Date().toISOString()
    };

    // Call appropriate callback based on mode
    if (editingMovie) {
      onUpdateMovie({ ...movieData, id: editingMovie.id });
    } else {
      onAddMovie({ ...movieData, id: Date.now() });
    }

    // Reset form
    resetForm();
  };

  // Reset form to initial state
  const resetForm = () => {
    setTitle('');
    setGenre('');
    setRating(0);
    setStatus('Want to Watch');
  };

  // Handle cancel edit
  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  return (
    <div className="movie-form-container">
      <h2 className="form-title">
        {editingMovie ? '✏️ Edit Movie' : '➕ Add New Movie'}
      </h2>
      
      <form onSubmit={handleSubmit} className="movie-form">
        {/* Movie Title Input */}
        <div className="form-group">
          <label htmlFor="title" className="form-label">Movie Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter movie title"
            className="form-input"
            required
          />
        </div>

        {/* Genre Selection */}
        <div className="form-group">
          <label htmlFor="genre" className="form-label">Genre *</label>
          <select
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="form-select"
            required
          >
            <option value="">Select a genre</option>
            {genres.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        {/* Rating Selection */}
        <div className="form-group">
          <label htmlFor="rating" className="form-label">
            Personal Rating (0-5)
          </label>
          <div className="rating-container">
            <input
              type="range"
              id="rating"
              min="0"
              max="5"
              step="1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="rating-slider"
            />
            <div className="rating-display">
              <span className="rating-stars">
                {'⭐'.repeat(rating)}
              </span>
              <span className="rating-number">{rating}/5</span>
            </div>
          </div>
        </div>

        {/* Watch Status Selection */}
        <div className="form-group">
          <label className="form-label">Watch Status *</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="status"
                value="Watched"
                checked={status === 'Watched'}
                onChange={(e) => setStatus(e.target.value)}
                className="radio-input"
              />
              <span className="radio-text">✓ Watched</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="status"
                value="Want to Watch"
                checked={status === 'Want to Watch'}
                onChange={(e) => setStatus(e.target.value)}
                className="radio-input"
              />
              <span className="radio-text">⏱ Want to Watch</span>
            </label>
          </div>
        </div>

        {/* Form Action Buttons */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingMovie ? '💾 Update Movie' : '➕ Add Movie'}
          </button>
          
          {editingMovie && (
            <button 
              type="button" 
              onClick={handleCancel} 
              className="btn btn-secondary"
            >
              ✕ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MovieForm;
