import React from 'react';

/**
 * MovieList Component
 * 
 * Displays all recorded movies in a table format with the ability to edit or delete each entry.
 * 
 * Features:
 * - Displays movies in a clean, organized table
 * - Shows title, genre, rating (with stars), watch status, and date added
 * - Edit button to modify movie details
 * - Delete button with confirmation to remove movies
 * - Visual indicators for watch status (icons and badges)
 * - Responsive table design
 * 
 * Visual Design:
 * - Cinematic table styling with warm brown borders
 * - Alternating row colors for better readability
 * - Gold accent for action buttons
 * - Status badges with appropriate colors (green for watched, orange for want-to-watch)
 * - Star ratings for visual appeal
 * - Proper spacing (padding: 16px for cells)
 * 
 * Props:
 * - movies: Array of movie objects to display
 * - onEditMovie: Callback function when edit button is clicked
 * - onDeleteMovie: Callback function when delete button is clicked
 */
const MovieList = ({ movies, onEditMovie, onDeleteMovie }) => {
  
  // Handle delete with confirmation
  const handleDelete = (movie) => {
    if (window.confirm(`Are you sure you want to delete "${movie.title}"?`)) {
      onDeleteMovie(movie.id);
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Render star rating
  const renderRating = (rating) => {
    if (rating === 0) {
      return <span className="rating-none">Not Rated</span>;
    }
    return (
      <span className="rating-stars-list">
        {'⭐'.repeat(rating)}
        <span className="rating-number-small"> {rating}/5</span>
      </span>
    );
  };

  // Render watch status badge
  const renderStatus = (status) => {
    const statusClass = status === 'Watched' ? 'status-watched' : 'status-want-to-watch';
    const statusIcon = status === 'Watched' ? '✓' : '⏱';
    return (
      <span className={`status-badge ${statusClass}`}>
        {statusIcon} {status}
      </span>
    );
  };

  // Show empty state if no movies
  if (movies.length === 0) {
    return (
      <div className="movie-list-container">
        <h2 className="list-title">🎬 Movie Collection</h2>
        <div className="empty-state">
          <div className="empty-icon">🎥</div>
          <p className="empty-text">No movies in your collection yet.</p>
          <p className="empty-subtext">Add your first movie above to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-list-container">
      <h2 className="list-title">
        🎬 Movie Collection ({movies.length})
      </h2>

      {/* Movie Table */}
      <div className="table-wrapper">
        <table className="movie-table">
          <thead>
            <tr>
              <th className="table-header">#</th>
              <th className="table-header">Title</th>
              <th className="table-header">Genre</th>
              <th className="table-header">Rating</th>
              <th className="table-header">Status</th>
              <th className="table-header">Date Added</th>
              <th className="table-header">Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie, index) => (
              <tr key={movie.id} className="table-row">
                {/* Row Number */}
                <td className="table-cell cell-number">{index + 1}</td>
                
                {/* Movie Title */}
                <td className="table-cell cell-title">
                  <strong>{movie.title}</strong>
                </td>
                
                {/* Genre */}
                <td className="table-cell cell-genre">
                  <span className="genre-tag">{movie.genre}</span>
                </td>
                
                {/* Rating */}
                <td className="table-cell cell-rating">
                  {renderRating(movie.rating)}
                </td>
                
                {/* Watch Status */}
                <td className="table-cell cell-status">
                  {renderStatus(movie.status)}
                </td>
                
                {/* Date Added */}
                <td className="table-cell cell-date">
                  {formatDate(movie.dateAdded)}
                </td>
                
                {/* Action Buttons */}
                <td className="table-cell cell-actions">
                  <div className="action-buttons">
                    <button
                      onClick={() => onEditMovie(movie)}
                      className="btn-action btn-edit"
                      title="Edit movie"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(movie)}
                      className="btn-action btn-delete"
                      title="Delete movie"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MovieList;
