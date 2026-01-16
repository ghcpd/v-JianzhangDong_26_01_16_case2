# Game Collection Tracker

A modern, visually rich Personal Game Collection & Play Tracker built with React.js and TypeScript. Track your games, record play status, ratings, progress, and view interactive insights on your gaming habits.

![Game Collection Tracker](https://img.shields.io/badge/React-18.2.0-61dafb?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-3178c6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646cff?style=flat-square&logo=vite)

---

## 📋 Project Overview

### Real-World Use Case

The **Game Collection Tracker** solves the common problem gamers face: keeping track of their game library across multiple platforms. Whether you're a casual gamer with a few titles or an enthusiast with hundreds of games, this application helps you:

- **Organize your collection** across different platforms (PC, PlayStation, Xbox, Nintendo Switch, etc.)
- **Track play progress** with visual indicators showing completion percentage
- **Rate and review** games with a 5-star rating system
- **Monitor gaming habits** through an interactive dashboard with charts and statistics
- **Never forget** which games you want to play or are currently playing

---

## ✨ Features

### 1. Add a Game
Add new games to your collection with comprehensive details:
- **Game Title**: The name of the game
- **Platform**: Choose from PC, PlayStation 5/4, Xbox Series X/S, Xbox One, Nintendo Switch, Mobile, Steam Deck, or Other
- **Genres**: Multi-select from 15 genre options (Action, Adventure, RPG, Strategy, etc.)
- **Play Status**: Set as "Played", "Want to Play", or "Currently Playing"
- **Rating**: 5-star rating system with half-star support (right-click for half stars)
- **Progress**: Completion percentage with visual slider
- **Hours Played**: Track total playtime
- **Last Played**: Date of last gaming session
- **Notes**: Optional notes for personal comments or reminders
- **Cover Image**: Optional URL for game cover art

**Implementation**: The `GameForm` component handles both add and edit modes with form validation, real-time feedback, and intuitive multi-select genre chips.

### 2. Edit Game Details
Update any game information at any time:
- Click the "Edit" button on any game card or table row
- Modify any field including progress, rating, or notes
- Changes are saved to local storage automatically

**Implementation**: The same `GameForm` component is reused in edit mode, pre-populated with existing game data. The `handleUpdateGame` function in `App.tsx` handles the update logic.

### 3. Delete a Game
Remove games from your collection safely:
- Click the "Delete" button on any game card or table row
- A confirmation modal appears to prevent accidental deletion
- Modal displays the game title and asks for confirmation
- Press "Delete" to confirm or "Cancel" to abort

**Implementation**: The `ConfirmModal` component provides a reusable confirmation dialog with keyboard support (Escape to cancel) and backdrop click handling.

### 4. View Game List
Browse your entire collection with powerful organization tools:
- **Grid View**: Beautiful card layout with cover images, ratings, and progress bars
- **Table View**: Compact table for scanning many games quickly
- **Search**: Real-time search by game title
- **Filter by Platform**: Show games for specific platforms
- **Filter by Status**: View only Played, Want to Play, or Currently Playing games
- **Filter by Genre**: Filter by any genre category
- **Sorting**: Sort by Title, Rating, Date Added, Hours Played, or Progress
- **Sort Direction**: Ascending or descending order

**Implementation**: The `GameList` component uses `useMemo` for efficient filtering and sorting. View switching is handled by the header navigation with persistent state.

### 5. Play Summary Dashboard
Interactive analytics dashboard showing your gaming habits:
- **Total Games**: Count of all games in collection
- **Games Played**: Number of completed games
- **Currently Playing**: Games in progress
- **Want to Play**: Backlog count
- **Average Rating**: Mean rating across all rated games
- **Total Hours Played**: Sum of all playtime

**Charts and Visualizations**:
- **Genre Distribution**: Donut chart showing game distribution by genre
- **Platform Distribution**: Horizontal bar chart of games per platform
- **Monthly Playtime**: Bar chart showing playtime distribution across months
- **Top Played Games**: List of 5 most-played games by hours
- **Highest Rated Games**: List of 5 top-rated games

**Implementation**: The `Dashboard` component uses Recharts library for data visualization. Statistics are calculated using `useMemo` for performance. Neon colors provide high visibility on the dark theme.

---

## 🎨 Design System

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Background Primary | `#121212` | Main background |
| Background Secondary | `#1e1e1e` | Cards, containers |
| Background Elevated | `#2a2a2a` | Headers, elevated sections |
| Neon Cyan | `#00ffff` | Primary accent, progress bars |
| Neon Magenta | `#ff00ff` | Secondary accent, "Currently Playing" |
| Neon Green | `#00ff00` | Success, "Played" status |
| Neon Yellow/Gold | `#ffd700` | Ratings, stars |
| Neon Red | `#ff6b6b` | Danger, delete actions |

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing Scale
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Running the Application

#### Option 1: Using start.bat (Recommended for Windows)

1. Double-click `start.bat` in the project folder
2. The script will:
   - Check for Node.js installation
   - Install dependencies (first run only)
   - Start the development server
   - Automatically open your default browser

#### Option 2: Using Command Line

```bash
# Navigate to project directory
cd path/to/game-collection-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open automatically at `http://localhost:3000`

---

## 📁 Project Structure

```
game-collection-tracker/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header with view controls
│   │   ├── GameList.tsx        # Game list with filters and sorting
│   │   ├── GameCard.tsx        # Individual game card (grid view)
│   │   ├── GameTableRow.tsx    # Individual game row (table view)
│   │   ├── GameForm.tsx        # Add/Edit game form
│   │   ├── Dashboard.tsx       # Statistics dashboard with charts
│   │   └── ConfirmModal.tsx    # Reusable confirmation dialog
│   ├── data/
│   │   └── sampleData.ts       # Sample games for demonstration
│   ├── styles/
│   │   └── index.css           # Global styles with design documentation
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces and types
│   ├── App.tsx                 # Main application component
│   └── main.tsx               # Application entry point
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite bundler configuration
├── start.bat                  # Windows startup script
└── README.md                  # This documentation
```

---

## 🛠 Technical Details

### Technologies Used

- **React 18.2** - UI library with hooks
- **TypeScript 5.3** - Type safety and better developer experience
- **Vite 5.0** - Fast build tool and dev server
- **Recharts 2.10** - Chart library for dashboard visualizations
- **Lucide React** - Icon library
- **UUID** - Unique ID generation for games

### State Management

- React hooks (`useState`, `useEffect`, `useMemo`, `useCallback`)
- Local Storage for data persistence

### Key Design Patterns

1. **Component Composition**: Reusable components with clear responsibilities
2. **Controlled Forms**: Form state managed by React
3. **Memoization**: `useMemo` and `useCallback` for performance optimization
4. **Prop Drilling Prevention**: State lifted to App component as needed

---

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint for code quality |

---

## 🔧 Customization

### Adding New Genres

Edit `src/types/index.ts`:
```typescript
export type GameGenre = 
  | 'Action'
  | 'YourNewGenre'  // Add here
  // ...existing genres
```

### Adding New Platforms

Edit `src/types/index.ts`:
```typescript
export type GamePlatform = 
  | 'PC'
  | 'YourNewPlatform'  // Add here
  // ...existing platforms
```

### Modifying Colors

Edit CSS custom properties in `src/styles/index.css`:
```css
:root {
  --neon-cyan: #00ffff;    /* Change accent colors */
  --bg-primary: #121212;   /* Change backgrounds */
}
```

---

## 📄 License

This project is open source and available for personal use.

---

## 🙏 Acknowledgments

- **Inter Font** by Rasmus Andersson
- **Lucide Icons** for beautiful open source icons
- **Recharts** for React charting library

---

Made with ❤️ for gamers who love to track their gaming adventures.
