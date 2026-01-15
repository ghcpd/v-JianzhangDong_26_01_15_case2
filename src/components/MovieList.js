/**
 * MovieList.js - Movie List Display Component
 * 
 * Displays all recorded movies in a visually appealing card-based layout.
 * Each movie card shows key details and provides edit/delete actions.
 * 
 * Props:
 * - movies: Array - List of movie objects to display
 * - onEdit: Function - Callback when edit button is clicked
 * - onDelete: Function - Callback when delete button is clicked
 * 
 * Features:
 * - Responsive grid layout for movie cards
 * - Visual distinction between watched and want-to-watch movies
 * - Star rating display with filled/empty states
 * - Chronological ordering with date display
 * - Empty state illustration when no movies exist
 * - Confirmation dialog for delete action
 * 
 * Design Notes:
 * - Cards use warm beige background with subtle shadow
 * - Watched movies have gold accent border
 * - Want-to-watch movies have muted brown border
 * - Genre displayed as pill/badge
 * - Hover effects for interactive feedback
 */

import React, { useState } from 'react';
import './MovieList.css';

function MovieList({ movies, onEdit, onDelete }) {
  /**
   * State: deleteConfirm
   * Tracks which movie's delete confirmation is showing
   */
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  /**
   * Handler: Show delete confirmation
   * @param {string} movieId - ID of movie to potentially delete
   */
  const handleDeleteClick = (movieId) => {
    setDeleteConfirm(movieId);
    console.log('[MovieList] Delete confirmation shown for movie ID:', movieId);
  };

  /**
   * Handler: Confirm deletion
   * @param {string} movieId - ID of movie to delete
   */
  const confirmDelete = (movieId) => {
    onDelete(movieId);
    setDeleteConfirm(null);
  };

  /**
   * Handler: Cancel deletion
   */
  const cancelDelete = () => {
    setDeleteConfirm(null);
    console.log('[MovieList] Delete cancelled');
  };

  /**
   * Render star rating display
   * @param {number} rating - Rating value (1-5)
   */
  const renderStars = (rating) => {
    return (
      <div className="movie-stars" aria-label={`Rating: ${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map(star => (
          <span 
            key={star} 
            className={`star ${star <= rating ? 'filled' : 'empty'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  /**
   * Format date for display
   * @param {string} dateString - ISO date string
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  /**
   * Get status display text and icon
   * @param {string} status - Movie watch status
   */
  const getStatusDisplay = (status) => {
    if (status === 'watched') {
      return { icon: '✓', text: 'Watched', className: 'status-watched' };
    }
    return { icon: '📋', text: 'Want to Watch', className: 'status-want-to-watch' };
  };

  // Empty state when no movies exist
  if (movies.length === 0) {
    return (
      <div className="movie-list-empty">
        <div className="empty-illustration">🎬</div>
        <h3 className="empty-title">Your collection is empty</h3>
        <p className="empty-text">
          Start building your movie collection by adding your first movie!
        </p>
      </div>
    );
  }

  return (
    <div className="movie-list-container">
      <h2 className="movie-list-title">
        <span className="title-icon">🎥</span>
        My Movies
        <span className="movie-count">({movies.length})</span>
      </h2>

      <div className="movie-grid">
        {movies.map(movie => {
          const statusDisplay = getStatusDisplay(movie.status);
          const isConfirmingDelete = deleteConfirm === movie.id;

          return (
            <div 
              key={movie.id} 
              className={`movie-card ${movie.status}`}
            >
              {/* Movie Status Badge */}
              <div className={`movie-status-badge ${statusDisplay.className}`}>
                <span className="status-badge-icon">{statusDisplay.icon}</span>
                <span className="status-badge-text">{statusDisplay.text}</span>
              </div>

              {/* Movie Content */}
              <div className="movie-card-content">
                <h3 className="movie-title">{movie.title}</h3>
                
                <div className="movie-genre">
                  <span className="genre-badge">{movie.genre}</span>
                </div>

                <div className="movie-rating">
                  {renderStars(movie.rating)}
                </div>

                <div className="movie-date">
                  Added: {formatDate(movie.dateAdded)}
                </div>
              </div>

              {/* Movie Actions */}
              <div className="movie-card-actions">
                {isConfirmingDelete ? (
                  <div className="delete-confirm">
                    <span className="confirm-text">Delete this movie?</span>
                    <div className="confirm-buttons">
                      <button 
                        className="btn-confirm-yes"
                        onClick={() => confirmDelete(movie.id)}
                      >
                        Yes
                      </button>
                      <button 
                        className="btn-confirm-no"
                        onClick={cancelDelete}
                      >
                        No
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button 
                      className="btn-edit"
                      onClick={() => onEdit(movie)}
                      aria-label={`Edit ${movie.title}`}
                    >
                      <span className="btn-icon">✏️</span>
                      Edit
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteClick(movie.id)}
                      aria-label={`Delete ${movie.title}`}
                    >
                      <span className="btn-icon">🗑️</span>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MovieList;
