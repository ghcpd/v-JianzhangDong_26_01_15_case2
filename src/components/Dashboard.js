/**
 * Dashboard.js - Watch Summary Dashboard Component
 * 
 * Displays summary statistics and visual indicators for the movie collection.
 * Shows key metrics including total movies, watched count, want-to-watch count,
 * and average rating with visual progress indicators.
 * 
 * Props:
 * - movies: Array - List of all movie objects
 * 
 * Features:
 * - Total movie count with film reel icon
 * - Watched movies count with percentage bar
 * - Want-to-watch count with percentage bar
 * - Average rating with star display
 * - Visual progress bars for watched/want-to-watch ratio
 * - Responsive card layout
 * 
 * Design Notes:
 * - Dashboard uses warm gradient background
 * - Stat cards have glass-morphism effect
 * - Progress bars use gold/orange gradients
 * - Stars rendered with SVG for crisp display
 * - Numbers use large, bold typography for impact
 */

import React from 'react';
import './Dashboard.css';

function Dashboard({ movies }) {
  /**
   * Calculate summary statistics from movies array
   */
  const calculateStats = () => {
    const total = movies.length;
    const watched = movies.filter(m => m.status === 'watched').length;
    const wantToWatch = movies.filter(m => m.status === 'want-to-watch').length;
    
    // Calculate average rating only from rated movies
    const totalRating = movies.reduce((sum, m) => sum + m.rating, 0);
    const averageRating = total > 0 ? (totalRating / total).toFixed(1) : 0;

    // Calculate percentages for progress bars
    const watchedPercent = total > 0 ? ((watched / total) * 100).toFixed(0) : 0;
    const wantToWatchPercent = total > 0 ? ((wantToWatch / total) * 100).toFixed(0) : 0;

    console.log('[Dashboard] Stats calculated:', {
      total,
      watched,
      wantToWatch,
      averageRating
    });

    return {
      total,
      watched,
      wantToWatch,
      averageRating,
      watchedPercent,
      wantToWatchPercent
    };
  };

  const stats = calculateStats();

  /**
   * Render visual stars for average rating
   * Shows filled, half, and empty stars based on rating
   */
  const renderAverageStars = () => {
    const fullStars = Math.floor(stats.averageRating);
    const hasHalfStar = stats.averageRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="average-stars">
        {/* Filled stars */}
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="star filled">★</span>
        ))}
        {/* Half star */}
        {hasHalfStar && (
          <span className="star half">★</span>
        )}
        {/* Empty stars */}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="star empty">★</span>
        ))}
      </div>
    );
  };

  return (
    <section className="dashboard" aria-label="Movie Collection Summary">
      <h2 className="dashboard-title">
        <span className="title-icon">📊</span>
        Collection Overview
      </h2>

      <div className="stats-grid">
        {/* Total Movies Card */}
        <div className="stat-card total-movies">
          <div className="stat-icon">🎬</div>
          <div className="stat-content">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total Movies</span>
          </div>
          <div className="stat-decoration">
            <div className="film-strip">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="film-frame"></div>
              ))}
            </div>
          </div>
        </div>

        {/* Watched Movies Card */}
        <div className="stat-card watched-movies">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <span className="stat-value">{stats.watched}</span>
            <span className="stat-label">Watched</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill watched-fill"
                style={{ width: `${stats.watchedPercent}%` }}
              ></div>
            </div>
            <span className="progress-text">{stats.watchedPercent}%</span>
          </div>
        </div>

        {/* Want to Watch Card */}
        <div className="stat-card want-to-watch-movies">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <span className="stat-value">{stats.wantToWatch}</span>
            <span className="stat-label">Want to Watch</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill want-fill"
                style={{ width: `${stats.wantToWatchPercent}%` }}
              ></div>
            </div>
            <span className="progress-text">{stats.wantToWatchPercent}%</span>
          </div>
        </div>

        {/* Average Rating Card */}
        <div className="stat-card average-rating">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <span className="stat-value">{stats.averageRating}</span>
            <span className="stat-label">Average Rating</span>
          </div>
          <div className="rating-visual">
            {renderAverageStars()}
          </div>
        </div>
      </div>

      {/* Quick Insights */}
      {movies.length > 0 && (
        <div className="quick-insights">
          <div className="insight">
            <span className="insight-icon">🎯</span>
            <span className="insight-text">
              {stats.watched > stats.wantToWatch 
                ? "Great progress! You've watched most of your collection."
                : stats.wantToWatch > stats.watched
                ? "So many movies to explore! Time for a movie night?"
                : "Perfectly balanced collection!"}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

export default Dashboard;
