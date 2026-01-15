import React from 'react';

/**
 * Dashboard Component
 * 
 * Displays a summary of the movie collection with key statistics:
 * - Total number of movies
 * - Number of watched movies
 * - Number of want-to-watch movies
 * - Average rating of watched movies
 * 
 * Visual Design:
 * - Uses card-based layout with cinematic styling
 * - Warm brown/beige color scheme (#8b7355, #d4a574)
 * - Gold accents (#d4a574) for highlights
 * - Large, readable numbers for key metrics
 * - Film strip decorative elements
 */
const Dashboard = ({ movies }) => {
  // Calculate statistics from the movies array
  const totalMovies = movies.length;
  const watchedMovies = movies.filter(movie => movie.status === 'Watched').length;
  const wantToWatchMovies = movies.filter(movie => movie.status === 'Want to Watch').length;
  
  // Calculate average rating (only for watched movies with ratings)
  const watchedWithRatings = movies.filter(
    movie => movie.status === 'Watched' && movie.rating > 0
  );
  const averageRating = watchedWithRatings.length > 0
    ? (watchedWithRatings.reduce((sum, movie) => sum + movie.rating, 0) / watchedWithRatings.length).toFixed(1)
    : 0;

  return (
    <div className="dashboard">
      {/* Dashboard Title with film reel icon */}
      <h2 className="dashboard-title">
        <span className="film-icon">🎬</span>
        Watch Summary Dashboard
      </h2>

      {/* Statistics Cards Container */}
      <div className="dashboard-grid">
        {/* Total Movies Card */}
        <div className="stat-card stat-card-primary">
          <div className="stat-icon">🎥</div>
          <div className="stat-content">
            <div className="stat-value">{totalMovies}</div>
            <div className="stat-label">Total Movies</div>
          </div>
        </div>

        {/* Watched Movies Card */}
        <div className="stat-card stat-card-success">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <div className="stat-value">{watchedMovies}</div>
            <div className="stat-label">Watched</div>
          </div>
        </div>

        {/* Want to Watch Card */}
        <div className="stat-card stat-card-pending">
          <div className="stat-icon">⏱</div>
          <div className="stat-content">
            <div className="stat-value">{wantToWatchMovies}</div>
            <div className="stat-label">Want to Watch</div>
          </div>
        </div>

        {/* Average Rating Card */}
        <div className="stat-card stat-card-rating">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-value">
              {averageRating}
              <span className="stat-value-sub">/5.0</span>
            </div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Visual Progress Bar for Watch Completion */}
      {totalMovies > 0 && (
        <div className="progress-container">
          <div className="progress-label">
            Collection Progress: {((watchedMovies / totalMovies) * 100).toFixed(0)}% Watched
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(watchedMovies / totalMovies) * 100}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
