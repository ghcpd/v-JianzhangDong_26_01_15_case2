/**
 * MovieForm.js - Movie Add/Edit Form Component
 * 
 * A modal form component for adding new movies or editing existing ones.
 * Displays as an overlay modal with a cinematic-themed design.
 * 
 * Props:
 * - movie: Object | null - The movie to edit, or null for adding new
 * - onSubmit: Function - Callback when form is submitted
 * - onClose: Function - Callback when modal is closed
 * 
 * Features:
 * - Form validation for required fields
 * - Interactive star rating selector
 * - Watch status toggle (Watched / Want to Watch)
 * - Genre selection from predefined list
 * - Responsive modal design with smooth animations
 * 
 * Design Notes:
 * - Modal overlay uses semi-transparent dark background
 * - Form card has warm beige background with gold accents
 * - Star rating uses interactive gold stars
 * - Buttons follow the warm brown/gold color scheme
 */

import React, { useState, useEffect } from 'react';
import './MovieForm.css';

// Predefined list of common movie genres
const GENRES = [
  'Action',
  'Adventure', 
  'Animation',
  'Comedy',
  'Crime',
  'Documentary',
  'Drama',
  'Family',
  'Fantasy',
  'Horror',
  'Mystery',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Western',
  'Other'
];

function MovieForm({ movie, onSubmit, onClose }) {
  /**
   * Form state with default values
   * When editing, these will be populated from the movie prop
   */
  const [formData, setFormData] = useState({
    title: '',
    genre: 'Drama',
    rating: 3,
    status: 'watched'
  });

  /**
   * Validation error state
   */
  const [errors, setErrors] = useState({});

  /**
   * Effect: Populate form with movie data when editing
   */
  useEffect(() => {
    if (movie) {
      setFormData({
        title: movie.title,
        genre: movie.genre,
        rating: movie.rating,
        status: movie.status
      });
      console.log('[MovieForm] Editing mode - loaded movie:', movie.title);
    } else {
      // Reset form for new movie
      setFormData({
        title: '',
        genre: 'Drama',
        rating: 3,
        status: 'watched'
      });
      console.log('[MovieForm] Add mode - form reset');
    }
  }, [movie]);

  /**
   * Handler: Update form field value
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * Handler: Update rating via star click
   * @param {number} starValue - Rating value (1-5)
   */
  const handleRatingClick = (starValue) => {
    setFormData(prev => ({
      ...prev,
      rating: starValue
    }));
    console.log('[MovieForm] Rating selected:', starValue);
  };

  /**
   * Handler: Validate and submit form
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Movie title is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      console.log('[MovieForm] Validation failed:', newErrors);
      return;
    }

    // Prepare movie data for submission
    const movieData = {
      ...formData,
      title: formData.title.trim(),
      rating: Number(formData.rating)
    };

    // Include ID if editing
    if (movie) {
      movieData.id = movie.id;
      movieData.dateAdded = movie.dateAdded;
    }

    console.log('[MovieForm] Submitting movie:', movieData);
    onSubmit(movieData);
  };

  /**
   * Handler: Close modal on backdrop click
   * @param {Event} e - Click event
   */
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  /**
   * Render star rating selector
   * Creates 5 clickable stars with filled/empty states
   */
  const renderStars = () => {
    return [1, 2, 3, 4, 5].map(star => (
      <button
        key={star}
        type="button"
        className={`star-btn ${star <= formData.rating ? 'filled' : 'empty'}`}
        onClick={() => handleRatingClick(star)}
        aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
      >
        ★
      </button>
    ));
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content">
        {/* Modal Header */}
        <div className="modal-header">
          <h2 className="modal-title">
            {movie ? '✏️ Edit Movie' : '🎬 Add New Movie'}
          </h2>
          <button 
            type="button" 
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Movie Form */}
        <form className="movie-form" onSubmit={handleSubmit}>
          {/* Title Input */}
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Movie Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className={`form-input ${errors.title ? 'error' : ''}`}
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter movie title..."
              autoFocus
            />
            {errors.title && (
              <span className="error-message">{errors.title}</span>
            )}
          </div>

          {/* Genre Select */}
          <div className="form-group">
            <label htmlFor="genre" className="form-label">
              Genre
            </label>
            <select
              id="genre"
              name="genre"
              className="form-select"
              value={formData.genre}
              onChange={handleChange}
            >
              {GENRES.map(genre => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          {/* Rating Stars */}
          <div className="form-group">
            <label className="form-label">
              Your Rating
            </label>
            <div className="star-rating">
              {renderStars()}
              <span className="rating-text">{formData.rating}/5</span>
            </div>
          </div>

          {/* Watch Status Toggle */}
          <div className="form-group">
            <label className="form-label">
              Watch Status
            </label>
            <div className="status-toggle">
              <button
                type="button"
                className={`status-btn ${formData.status === 'watched' ? 'active' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, status: 'watched' }))}
              >
                <span className="status-icon">✓</span>
                Watched
              </button>
              <button
                type="button"
                className={`status-btn ${formData.status === 'want-to-watch' ? 'active' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, status: 'want-to-watch' }))}
              >
                <span className="status-icon">📋</span>
                Want to Watch
              </button>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              {movie ? 'Save Changes' : 'Add Movie'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MovieForm;
