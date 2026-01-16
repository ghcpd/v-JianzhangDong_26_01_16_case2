import React, { useState } from 'react';
import { Game, FilterOptions } from '../types/Game';
import GameCard from './GameCard';

interface GameListProps {
  games: Game[];
  onEdit: (game: Game) => void;
  onDelete: (game: Game) => void;
}

/**
 * GameList Component
 * Displays all games with filtering, sorting, and search capabilities
 * Supports card/grid layout with responsive design
 */
const GameList: React.FC<GameListProps> = ({ games, onEdit, onDelete }) => {
  // Filter and sort state
  const [filters, setFilters] = useState<FilterOptions>({
    searchTerm: '',
    playStatus: 'All',
    genre: 'All',
    sortBy: 'dateAdded',
    sortOrder: 'desc'
  });

  // Get unique genres from all games
  const allGenres = Array.from(
    new Set(games.flatMap(game => game.genres))
  ).sort();

  /**
   * Apply filters and sorting to games
   */
  const getFilteredAndSortedGames = (): Game[] => {
    let filtered = [...games];

    // Apply search filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(game =>
        game.title.toLowerCase().includes(searchLower) ||
        game.platform.toLowerCase().includes(searchLower) ||
        game.notes.toLowerCase().includes(searchLower)
      );
    }

    // Apply play status filter
    if (filters.playStatus !== 'All') {
      filtered = filtered.filter(game => game.playStatus === filters.playStatus);
    }

    // Apply genre filter
    if (filters.genre !== 'All') {
      filtered = filtered.filter(game => game.genres.includes(filters.genre));
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (filters.sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'rating':
          comparison = a.rating - b.rating;
          break;
        case 'dateAdded':
          comparison = new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
          break;
        case 'hoursPlayed':
          comparison = a.hoursPlayed - b.hoursPlayed;
          break;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  };

  const filteredGames = getFilteredAndSortedGames();

  /**
   * Update filter state
   */
  const updateFilter = (key: keyof FilterOptions, value: string) => {
    setFilters({ ...filters, [key]: value });
  };

  /**
   * Toggle sort order
   */
  const toggleSortOrder = () => {
    setFilters({ ...filters, sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' });
  };

  return (
    <div className="game-list">
      {/* Filter and Search Section */}
      <div className="filter-section">
        <div className="filter-row">
          {/* Search Input */}
          <div className="filter-group">
            <label htmlFor="search">🔍 Search</label>
            <input
              id="search"
              type="text"
              placeholder="Search by title, platform, or notes..."
              value={filters.searchTerm}
              onChange={(e) => updateFilter('searchTerm', e.target.value)}
              className="search-input"
            />
          </div>

          {/* Play Status Filter */}
          <div className="filter-group">
            <label htmlFor="status">📊 Status</label>
            <select
              id="status"
              value={filters.playStatus}
              onChange={(e) => updateFilter('playStatus', e.target.value)}
              className="filter-select"
            >
              <option value="All">All Status</option>
              <option value="Played">Played</option>
              <option value="Currently Playing">Currently Playing</option>
              <option value="Want to Play">Want to Play</option>
            </select>
          </div>

          {/* Genre Filter */}
          <div className="filter-group">
            <label htmlFor="genre">🎯 Genre</label>
            <select
              id="genre"
              value={filters.genre}
              onChange={(e) => updateFilter('genre', e.target.value)}
              className="filter-select"
            >
              <option value="All">All Genres</option>
              {allGenres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="filter-group">
            <label htmlFor="sortBy">⚡ Sort By</label>
            <select
              id="sortBy"
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value as FilterOptions['sortBy'])}
              className="filter-select"
            >
              <option value="dateAdded">Date Added</option>
              <option value="title">Title</option>
              <option value="rating">Rating</option>
              <option value="hoursPlayed">Hours Played</option>
            </select>
          </div>

          {/* Sort Order Toggle */}
          <div className="filter-group">
            <label>&nbsp;</label>
            <button
              onClick={toggleSortOrder}
              className="sort-order-btn"
              title={`Sort ${filters.sortOrder === 'asc' ? 'Ascending' : 'Descending'}`}
            >
              {filters.sortOrder === 'asc' ? '⬆️ Asc' : '⬇️ Desc'}
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          Showing {filteredGames.length} of {games.length} games
        </div>
      </div>

      {/* Game Cards Grid */}
      <div className="game-grid">
        {filteredGames.map(game => (
          <GameCard
            key={game.id}
            game={game}
            onEdit={() => onEdit(game)}
            onDelete={() => onDelete(game)}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredGames.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h2>No Games Found</h2>
          <p>Try adjusting your filters or search term</p>
        </div>
      )}
    </div>
  );
};

export default GameList;
