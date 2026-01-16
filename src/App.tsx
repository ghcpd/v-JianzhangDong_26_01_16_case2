import React, { useState, useEffect } from 'react';
import { Game, FilterOptions } from './types/Game';
import Dashboard from './components/Dashboard';
import GameList from './components/GameList';
import GameForm from './components/GameForm';
import DeleteConfirmation from './components/DeleteConfirmation';
import './styles/App.css';

/**
 * Main App Component
 * Manages the entire game collection application state and coordinates between components
 */
const App: React.FC = () => {
  // State management for games collection
  const [games, setGames] = useState<Game[]>([]);
  const [currentView, setCurrentView] = useState<'dashboard' | 'list'>('dashboard');
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [gameToDelete, setGameToDelete] = useState<Game | null>(null);

  // Load games from localStorage on mount
  useEffect(() => {
    const storedGames = localStorage.getItem('gameCollection');
    if (storedGames) {
      setGames(JSON.parse(storedGames));
    } else {
      // Add sample data if no games exist
      const sampleGames: Game[] = [
        {
          id: '1',
          title: 'The Legend of Zelda: Breath of the Wild',
          platform: 'Nintendo Switch',
          genres: ['Action', 'Adventure', 'RPG'],
          playStatus: 'Played',
          rating: 9.5,
          progress: 100,
          notes: 'Absolutely amazing open-world experience!',
          dateAdded: '2024-01-15',
          hoursPlayed: 120
        },
        {
          id: '2',
          title: 'Cyberpunk 2077',
          platform: 'PC',
          genres: ['Action', 'RPG', 'Sci-Fi'],
          playStatus: 'Currently Playing',
          rating: 8.0,
          progress: 60,
          notes: 'Great story and visuals after patches',
          dateAdded: '2024-02-10',
          hoursPlayed: 45
        },
        {
          id: '3',
          title: 'Hollow Knight',
          platform: 'PC',
          genres: ['Metroidvania', 'Platformer', 'Indie'],
          playStatus: 'Want to Play',
          rating: 0,
          progress: 0,
          notes: 'Heard great things about this one',
          dateAdded: '2024-03-05',
          hoursPlayed: 0
        }
      ];
      setGames(sampleGames);
      localStorage.setItem('gameCollection', JSON.stringify(sampleGames));
    }
  }, []);

  // Save games to localStorage whenever they change
  useEffect(() => {
    if (games.length > 0) {
      localStorage.setItem('gameCollection', JSON.stringify(games));
    }
  }, [games]);

  /**
   * Add a new game to the collection
   */
  const handleAddGame = (game: Omit<Game, 'id' | 'dateAdded'>) => {
    const newGame: Game = {
      ...game,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setGames([...games, newGame]);
    setShowForm(false);
  };

  /**
   * Update an existing game
   */
  const handleUpdateGame = (updatedGame: Game) => {
    setGames(games.map(g => g.id === updatedGame.id ? updatedGame : g));
    setEditingGame(null);
    setShowForm(false);
  };

  /**
   * Save game (handles both add and update)
   */
  const handleSaveGame = (game: Omit<Game, 'id' | 'dateAdded'> | Game) => {
    if ('id' in game) {
      // It's an update
      handleUpdateGame(game as Game);
    } else {
      // It's a new game
      handleAddGame(game);
    }
  };

  /**
   * Delete a game from the collection
   */
  const handleDeleteGame = (gameId: string) => {
    setGames(games.filter(g => g.id !== gameId));
    setGameToDelete(null);
  };

  /**
   * Open the form for editing a game
   */
  const handleEditClick = (game: Game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  /**
   * Open the form for adding a new game
   */
  const handleAddClick = () => {
    setEditingGame(null);
    setShowForm(true);
  };

  /**
   * Cancel form editing
   */
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingGame(null);
  };

  return (
    <div className="app">
      {/* Header Section */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="icon">🎮</span>
            Game Collection Tracker
          </h1>
          <p className="app-subtitle">Manage your gaming library with style</p>
        </div>
        
        {/* Navigation Tabs */}
        <nav className="nav-tabs">
          <button
            className={`nav-tab ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-tab ${currentView === 'list' ? 'active' : ''}`}
            onClick={() => setCurrentView('list')}
          >
            📚 Collection
          </button>
          <button
            className="nav-tab add-button"
            onClick={handleAddClick}
          >
            ➕ Add Game
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="app-main">
        {showForm ? (
          <div className="form-overlay">
            <GameForm
              game={editingGame}
              onSave={handleSaveGame}
              onCancel={handleCancelForm}
            />
          </div>
        ) : currentView === 'dashboard' ? (
          <Dashboard games={games} />
        ) : (
          <GameList
            games={games}
            onEdit={handleEditClick}
            onDelete={(game) => setGameToDelete(game)}
          />
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {gameToDelete && (
        <DeleteConfirmation
          game={gameToDelete}
          onConfirm={() => handleDeleteGame(gameToDelete.id)}
          onCancel={() => setGameToDelete(null)}
        />
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>Game Collection Tracker © 2026 | Track • Rate • Play</p>
      </footer>
    </div>
  );
};

export default App;
