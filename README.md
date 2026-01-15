# 🎬 Movie Collection Dashboard

A **Local Movie Collection & Watch History Dashboard** built with React. This personal movie tracking application allows users to record movies they have watched or want to watch, update movie details, and view summaries and trends to better understand their viewing habits.

---

## 📖 Project Overview

### Real-World Use Case

This application serves as a personal movie collection manager, perfect for:

- **Movie enthusiasts** who want to track their viewing history
- **Film buffs** who maintain a watchlist of movies to explore
- **Anyone** who wants to rate and organize their movie collection

Whether you're a casual viewer or a dedicated cinephile, this dashboard helps you:
- Keep a record of movies you've watched
- Maintain a list of movies you want to watch
- Rate movies based on your personal experience
- Visualize your viewing habits with summary statistics

---

## ✨ Features

### 1. ➕ Add a Movie
Add new movie records to your collection with:
- **Title**: The movie name
- **Genre**: Select from 16 common genres (Action, Comedy, Drama, etc.)
- **Personal Rating**: 1-5 star rating system
- **Watch Status**: Mark as "Watched" or "Want to Watch"

**Implementation**: Modal form with validation, interactive star rating selector, and toggle buttons for watch status. Data is saved to localStorage for persistence.

### 2. ✏️ Edit Movie Details
Modify any existing movie record:
- Update title, genre, rating, or watch status
- Changes are immediately reflected in the list
- Original date added is preserved

**Implementation**: Same modal form as "Add Movie" but pre-populated with existing movie data. The form detects edit mode automatically based on props.

### 3. 🗑️ Delete a Movie
Remove movies from your collection:
- Confirmation dialog prevents accidental deletions
- Movie is removed from localStorage
- List updates immediately

**Implementation**: Two-step deletion with confirmation buttons. State management ensures the confirmation dialog resets properly.

### 4. 📋 View Movie List
Display all recorded movies in a responsive grid layout:
- Card-based design with key movie information
- Visual distinction between watched and want-to-watch movies
- Star ratings displayed visually
- Date added shown for each movie
- Empty state illustration when no movies exist

**Implementation**: Responsive CSS Grid layout with cards that adapt from 4 columns on desktop to 1 column on mobile.

### 5. 📊 Display Watch Summary Dashboard
Interactive dashboard with visual statistics:
- **Total Movies**: Count of all movies in collection
- **Watched**: Number of movies marked as watched (with percentage)
- **Want to Watch**: Number of movies on watchlist (with percentage)
- **Average Rating**: Mean rating across all movies with star display
- **Quick Insights**: Dynamic text based on collection status

**Implementation**: Real-time calculations from movie data, progress bars with smooth animations, and responsive grid layout.

---

## 🎨 Design System

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Deep Brown | `#3d3024` | Dark backgrounds, primary text |
| Warm Brown | `#5d4e37` | Secondary elements |
| Medium Brown | `#6b5c4a` | Body text |
| Warm Beige | `#f5f0e8` | Primary background |
| Light Beige | `#faf8f5` | Card backgrounds |
| Gold (Accent) | `#c9a227` | Highlights, active states, buttons |
| Warm Gold | `#d4af37` | Hover states |

### Typography

- **Font Family**: System font stack for optimal performance
- **Sizes**: 2rem (titles) → 0.75rem (captions)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing

- **Base unit**: 4px
- **Common values**: 8px, 16px, 24px, 32px
- **Container max-width**: 1200px

---

## 🚀 How to Run

### Prerequisites

- **Node.js** v14 or higher ([Download here](https://nodejs.org/))
- **npm** (included with Node.js)

### Quick Start (Windows)

1. **Double-click `start.bat`** or run it from command prompt:
   ```batch
   start.bat
   ```

2. The script will:
   - Check for Node.js installation
   - Install dependencies (first run only)
   - Start the development server
   - Open your default browser to `http://localhost:3000`

### Manual Start

If you prefer to run commands manually:

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The application will automatically open in your browser at `http://localhost:3000`.

---

## 📁 Project Structure

```
movie-collection-dashboard/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/
│   │   ├── Dashboard.js    # Summary statistics component
│   │   ├── Dashboard.css   # Dashboard styles
│   │   ├── MovieForm.js    # Add/Edit movie modal
│   │   ├── MovieForm.css   # Form styles
│   │   ├── MovieList.js    # Movie grid display
│   │   └── MovieList.css   # List styles
│   ├── App.js              # Main application component
│   ├── App.css             # Application-wide styles
│   ├── index.js            # React entry point
│   └── index.css           # Global CSS reset
├── package.json            # Dependencies and scripts
├── start.bat               # Windows startup script
└── README.md               # This documentation
```

---

## 🔧 Technical Details

### Technologies Used

- **React 18**: Modern React with hooks and functional components
- **CSS3**: Custom styling with CSS variables, Grid, and Flexbox
- **localStorage**: Client-side data persistence

### Key Technical Decisions

1. **State Management**: React's `useState` and `useEffect` hooks for local state management. No external state library needed for this scale.

2. **Data Persistence**: localStorage for simple, client-side data storage that persists across browser sessions.

3. **Responsive Design**: CSS Grid with `auto-fill` and `minmax()` for fluid responsive layouts.

4. **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation support.

---

## 📝 Console Logging

The application includes console logs for debugging:

- `[App]` - Application-level events (add, edit, delete movies)
- `[MovieForm]` - Form-related events
- `[MovieList]` - List interactions
- `[Dashboard]` - Statistics calculations

---

## 🌟 Future Enhancements

Potential features for future versions:

- [ ] Search and filter movies
- [ ] Sort by different criteria
- [ ] Export/import collection
- [ ] Movie poster images
- [ ] Tags and custom categories
- [ ] Dark mode toggle

---

## 📄 License

This project is created for demonstration purposes.

---

**Enjoy tracking your movie collection! 🎥🍿**
