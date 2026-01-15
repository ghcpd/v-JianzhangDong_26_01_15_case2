/**
 * App.js - Main Application Component
 * 
 * This is the root component of the Movie Collection Dashboard.
 * It manages the global state for all movies and coordinates between
 * the Dashboard, MovieForm, and MovieList components.
 * 
 * State Management:
 * - movies: Array of movie objects stored in localStorage for persistence
 * - editingMovie: Currently selected movie for editing (null when adding new)
 * - showForm: Boolean to toggle the movie form modal visibility
 * 
 * Features:
 * 1. Add new movies with title, genre, rating, and watch status
 * 2. Edit existing movie details
 * 3. Delete movies from the collection
 * 4. View all movies in a list/table format
 * 5. Dashboard with summary statistics and visual indicators
 */

import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';

function App() {
  /**
   * State: movies
   * Array of movie objects with the following structure:
   * {
   *   id: string (unique identifier using timestamp),
   *   title: string (movie title),
   *   genre: string (movie genre),
   *   rating: number (1-5 personal rating),
   *   status: string ('watched' | 'want-to-watch'),
   *   dateAdded: string (ISO date string)
   * }
   */
  const [movies, setMovies] = useState(() => {
    // Initialize state from localStorage for data persistence
    const savedMovies = localStorage.getItem('movieCollection');
    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  /**
   * State: editingMovie
   * Holds the movie object currently being edited, or null for new movie
   */
  const [editingMovie, setEditingMovie] = useState(null);

  /**
   * State: showForm
   * Controls the visibility of the movie form modal
   */
  const [showForm, setShowForm] = useState(false);

  /**
   * Effect: Persist movies to localStorage
   * Runs whenever the movies array changes to ensure data persistence
   */
  useEffect(() => {
    localStorage.setItem('movieCollection', JSON.stringify(movies));
    console.log('[App] Movies saved to localStorage:', movies.length, 'movies');
  }, [movies]);

  /**
   * Handler: Add a new movie to the collection
   * @param {Object} movieData - Movie data without id and dateAdded
   */
  const handleAddMovie = (movieData) => {
    const newMovie = {
      ...movieData,
      id: Date.now().toString(), // Unique ID using timestamp
      dateAdded: new Date().toISOString()
    };
    setMovies(prevMovies => [newMovie, ...prevMovies]);
    setShowForm(false);
    console.log('[App] Movie added:', newMovie.title);
  };

  /**
   * Handler: Update an existing movie's details
   * @param {Object} updatedMovie - Complete movie object with updates
   */
  const handleEditMovie = (updatedMovie) => {
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === updatedMovie.id ? updatedMovie : movie
      )
    );
    setEditingMovie(null);
    setShowForm(false);
    console.log('[App] Movie updated:', updatedMovie.title);
  };

  /**
   * Handler: Remove a movie from the collection
   * @param {string} movieId - ID of the movie to delete
   */
  const handleDeleteMovie = (movieId) => {
    const movieToDelete = movies.find(m => m.id === movieId);
    setMovies(prevMovies => prevMovies.filter(movie => movie.id !== movieId));
    console.log('[App] Movie deleted:', movieToDelete?.title);
  };

  /**
   * Handler: Open form for adding a new movie
   */
  const openAddForm = () => {
    setEditingMovie(null);
    setShowForm(true);
    console.log('[App] Opening add movie form');
  };

  /**
   * Handler: Open form for editing an existing movie
   * @param {Object} movie - The movie object to edit
   */
  const openEditForm = (movie) => {
    setEditingMovie(movie);
    setShowForm(true);
    console.log('[App] Opening edit form for:', movie.title);
  };

  /**
   * Handler: Close the movie form modal
   */
  const closeForm = () => {
    setEditingMovie(null);
    setShowForm(false);
    console.log('[App] Form closed');
  };

  return (
    <div className="app">
      {/* Header Section with Film Reel Decoration */}
      <header className="app-header">
        <div className="header-content">
          <div className="film-reel-icon">🎬</div>
          <h1 className="app-title">My Movie Collection</h1>
          <p className="app-subtitle">Track your cinematic journey</p>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="app-main">
        {/* Dashboard Section - Summary Statistics */}
        <Dashboard movies={movies} />

        {/* Action Bar - Add Movie Button */}
        <div className="action-bar">
          <button className="btn-add-movie" onClick={openAddForm}>
            <span className="btn-icon">+</span>
            <span className="btn-text">Add Movie</span>
          </button>
        </div>

        {/* Movie List Section */}
        <MovieList
          movies={movies}
          onEdit={openEditForm}
          onDelete={handleDeleteMovie}
        />
      </main>

      {/* Movie Form Modal */}
      {showForm && (
        <MovieForm
          movie={editingMovie}
          onSubmit={editingMovie ? handleEditMovie : handleAddMovie}
          onClose={closeForm}
        />
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>🎥 Movie Collection Dashboard © 2026 | Track • Organize • Enjoy</p>
      </footer>
    </div>
  );
}

export default App;
