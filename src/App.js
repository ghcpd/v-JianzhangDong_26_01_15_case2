import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';

/**
 * Main App Component
 * 
 * Manages the entire Movie Collection Dashboard application.
 * 
 * Features:
 * - Centralized state management for all movies
 * - Local storage persistence (movies saved in browser)
 * - Handles adding, editing, and deleting movies
 * - Coordinates communication between child components
 * - Responsive layout with cinematic design
 * 
 * State Management:
 * - movies: Array of all movie records
 * - editingMovie: Currently selected movie for editing (null when not editing)
 * 
 * Local Storage:
 * - Automatically saves movies to browser's localStorage
 * - Loads saved movies on app initialization
 * - Ensures data persists between sessions
 */
function App() {
  // State for movie collection
  const [movies, setMovies] = useState([]);
  
  // State for editing mode
  const [editingMovie, setEditingMovie] = useState(null);

  // Load movies from localStorage on component mount
  useEffect(() => {
    const savedMovies = localStorage.getItem('movieCollection');
    if (savedMovies) {
      try {
        const parsedMovies = JSON.parse(savedMovies);
        setMovies(parsedMovies);
      } catch (error) {
        console.error('Error loading movies from localStorage:', error);
      }
    }
  }, []);

  // Save movies to localStorage whenever movies array changes
  useEffect(() => {
    if (movies.length >= 0) {
      localStorage.setItem('movieCollection', JSON.stringify(movies));
    }
  }, [movies]);

  /**
   * Add a new movie to the collection
   * @param {Object} movie - Movie object with title, genre, rating, status, dateAdded, and id
   */
  const handleAddMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  /**
   * Update an existing movie's details
   * @param {Object} updatedMovie - Updated movie object with same id
   */
  const handleUpdateMovie = (updatedMovie) => {
    setMovies(movies.map(movie => 
      movie.id === updatedMovie.id ? updatedMovie : movie
    ));
    setEditingMovie(null); // Exit edit mode
  };

  /**
   * Delete a movie from the collection
   * @param {number} movieId - ID of the movie to delete
   */
  const handleDeleteMovie = (movieId) => {
    setMovies(movies.filter(movie => movie.id !== movieId));
    // If we're editing the movie being deleted, cancel edit mode
    if (editingMovie && editingMovie.id === movieId) {
      setEditingMovie(null);
    }
  };

  /**
   * Enter edit mode for a specific movie
   * @param {Object} movie - Movie object to edit
   */
  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    // Scroll to top to show the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Cancel edit mode and return to add mode
   */
  const handleCancelEdit = () => {
    setEditingMovie(null);
  };

  return (
    <div className="app">
      {/* App Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">🎬</span>
            Movie Collection Dashboard
          </h1>
          <p className="app-subtitle">
            Track your personal movie collection, ratings, and watch history
          </p>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="app-container">
        {/* Dashboard Summary Section */}
        <section className="section">
          <Dashboard movies={movies} />
        </section>

        {/* Movie Form Section */}
        <section className="section">
          <MovieForm
            editingMovie={editingMovie}
            onAddMovie={handleAddMovie}
            onUpdateMovie={handleUpdateMovie}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        {/* Movie List Section */}
        <section className="section">
          <MovieList
            movies={movies}
            onEditMovie={handleEditMovie}
            onDeleteMovie={handleDeleteMovie}
          />
        </section>
      </div>

      {/* App Footer */}
      <footer className="app-footer">
        <p>🎥 Movie Collection Dashboard - Your Personal Cinema Tracker</p>
      </footer>
    </div>
  );
}

export default App;
