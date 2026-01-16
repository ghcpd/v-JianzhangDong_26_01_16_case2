/**
 * App Component - Main Application Container
 * 
 * This is the root component that manages the overall application state,
 * including the game collection, active view, and modal states.
 * 
 * Architecture:
 * - Uses React hooks for state management (useState, useEffect)
 * - Local storage for data persistence
 * - Component composition for UI organization
 */

import React, { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { 
  Game, 
  GameFormData, 
  GameFilters, 
  SortOptions, 
  ConfirmModalState,
  ViewMode 
} from './types';
import { Header } from './components/Header';
import { GameList } from './components/GameList';
import { GameForm } from './components/GameForm';
import { Dashboard } from './components/Dashboard';
import { ConfirmModal } from './components/ConfirmModal';
import { sampleGames } from './data/sampleData';

// Storage key for persisting games in localStorage
const STORAGE_KEY = 'gameCollectionTracker';

/**
 * Main Application Component
 */
const App: React.FC = () => {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  
  /**
   * Game collection state
   * Stores all games in the user's collection
   */
  const [games, setGames] = useState<Game[]>(() => {
    // Initialize from localStorage or use sample data
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return sampleGames;
      }
    }
    return sampleGames;
  });

  /**
   * Active view state
   * Controls which main section is displayed
   */
  const [activeView, setActiveView] = useState<'list' | 'dashboard' | 'add' | 'edit'>('list');

  /**
   * Currently editing game
   * Stores the game being edited (null when adding new)
   */
  const [editingGame, setEditingGame] = useState<Game | null>(null);

  /**
   * View mode for game list (grid or table)
   */
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  /**
   * Filter state for game list
   */
  const [filters, setFilters] = useState<GameFilters>({
    search: '',
    platform: 'All',
    playStatus: 'All',
    genre: 'All',
  });

  /**
   * Sort options for game list
   */
  const [sortOptions, setSortOptions] = useState<SortOptions>({
    field: 'dateAdded',
    direction: 'desc',
  });

  /**
   * Confirmation modal state
   */
  const [confirmModal, setConfirmModal] = useState<ConfirmModalState>({
    isOpen: false,
    gameId: null,
    gameTitle: '',
  });

  // ============================================
  // EFFECTS
  // ============================================

  /**
   * Persist games to localStorage whenever they change
   */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
  }, [games]);

  // ============================================
  // GAME CRUD OPERATIONS
  // ============================================

  /**
   * Add a new game to the collection
   * @param formData - The form data for the new game
   */
  const handleAddGame = useCallback((formData: GameFormData) => {
    const newGame: Game = {
      ...formData,
      id: uuidv4(),
      dateAdded: new Date().toISOString(),
    };
    setGames(prev => [newGame, ...prev]);
    setActiveView('list');
    console.log('[GameTracker] Game added:', newGame.title);
  }, []);

  /**
   * Update an existing game
   * @param formData - The updated form data
   */
  const handleUpdateGame = useCallback((formData: GameFormData) => {
    if (!editingGame) return;
    
    const updatedGame: Game = {
      ...editingGame,
      ...formData,
    };
    
    setGames(prev => 
      prev.map(game => game.id === editingGame.id ? updatedGame : game)
    );
    setEditingGame(null);
    setActiveView('list');
    console.log('[GameTracker] Game updated:', updatedGame.title);
  }, [editingGame]);

  /**
   * Initiate game deletion (shows confirmation modal)
   * @param game - The game to delete
   */
  const handleDeleteClick = useCallback((game: Game) => {
    setConfirmModal({
      isOpen: true,
      gameId: game.id,
      gameTitle: game.title,
    });
  }, []);

  /**
   * Confirm and execute game deletion
   */
  const handleConfirmDelete = useCallback(() => {
    if (confirmModal.gameId) {
      setGames(prev => prev.filter(game => game.id !== confirmModal.gameId));
      console.log('[GameTracker] Game deleted:', confirmModal.gameTitle);
    }
    setConfirmModal({ isOpen: false, gameId: null, gameTitle: '' });
  }, [confirmModal.gameId, confirmModal.gameTitle]);

  /**
   * Cancel game deletion
   */
  const handleCancelDelete = useCallback(() => {
    setConfirmModal({ isOpen: false, gameId: null, gameTitle: '' });
  }, []);

  /**
   * Start editing a game
   * @param game - The game to edit
   */
  const handleEditClick = useCallback((game: Game) => {
    setEditingGame(game);
    setActiveView('edit');
  }, []);

  /**
   * Cancel form (add or edit)
   */
  const handleCancelForm = useCallback(() => {
    setEditingGame(null);
    setActiveView('list');
  }, []);

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="app">
      {/* Header with navigation */}
      <Header 
        activeView={activeView}
        onNavigate={setActiveView}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* Main content area */}
      <main className="main-content">
        {/* Game List View */}
        {activeView === 'list' && (
          <GameList
            games={games}
            filters={filters}
            onFiltersChange={setFilters}
            sortOptions={sortOptions}
            onSortChange={setSortOptions}
            viewMode={viewMode}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}

        {/* Dashboard View */}
        {activeView === 'dashboard' && (
          <Dashboard games={games} />
        )}

        {/* Add Game Form */}
        {activeView === 'add' && (
          <GameForm
            mode="add"
            onSubmit={handleAddGame}
            onCancel={handleCancelForm}
          />
        )}

        {/* Edit Game Form */}
        {activeView === 'edit' && editingGame && (
          <GameForm
            mode="edit"
            initialData={editingGame}
            onSubmit={handleUpdateGame}
            onCancel={handleCancelForm}
          />
        )}
      </main>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Delete Game"
        message={`Are you sure you want to delete "${confirmModal.gameTitle}"? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        variant="danger"
      />
    </div>
  );
};

export default App;
