/**
 * GameList Component
 * 
 * Displays the game collection in either grid (card) or table layout.
 * Supports filtering, sorting, and searching games.
 * 
 * Features:
 * - Dual view modes: Grid (cards) and Table
 * - Real-time search filtering
 * - Platform, status, and genre filters
 * - Sorting by multiple fields
 * - Responsive design
 * 
 * Design Notes:
 * - Grid view uses card layout with hover effects
 * - Table view is compact with sortable headers
 * - Neon accents for progress bars and ratings
 */

import React, { useMemo } from 'react';
import { Search, Filter, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { 
  Game, 
  GameFilters, 
  SortOptions, 
  ViewMode,
  PLATFORM_OPTIONS,
  PLAY_STATUS_OPTIONS,
  GENRE_OPTIONS,
} from '../types';
import { GameCard } from './GameCard';
import { GameTableRow } from './GameTableRow';

interface GameListProps {
  games: Game[];
  filters: GameFilters;
  onFiltersChange: (filters: GameFilters) => void;
  sortOptions: SortOptions;
  onSortChange: (sort: SortOptions) => void;
  viewMode: ViewMode;
  onEdit: (game: Game) => void;
  onDelete: (game: Game) => void;
}

/**
 * GameList Component
 * Main view for displaying and managing the game collection
 */
export const GameList: React.FC<GameListProps> = ({
  games,
  filters,
  onFiltersChange,
  sortOptions,
  onSortChange,
  viewMode,
  onEdit,
  onDelete,
}) => {
  /**
   * Filter and sort games based on current settings
   */
  const filteredGames = useMemo(() => {
    let result = [...games];

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(game => 
        game.title.toLowerCase().includes(searchLower)
      );
    }

    // Apply platform filter
    if (filters.platform !== 'All') {
      result = result.filter(game => game.platform === filters.platform);
    }

    // Apply play status filter
    if (filters.playStatus !== 'All') {
      result = result.filter(game => game.playStatus === filters.playStatus);
    }

    // Apply genre filter
    if (filters.genre !== 'All') {
      result = result.filter(game => game.genres.includes(filters.genre));
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;
      
      switch (sortOptions.field) {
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
        case 'progress':
          comparison = a.progress - b.progress;
          break;
      }
      
      return sortOptions.direction === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [games, filters, sortOptions]);

  /**
   * Handle filter input changes
   */
  const handleFilterChange = (key: keyof GameFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  /**
   * Handle sort column click
   */
  const handleSortClick = (field: SortOptions['field']) => {
    onSortChange({
      field,
      direction: sortOptions.field === field && sortOptions.direction === 'asc' 
        ? 'desc' 
        : 'asc',
    });
  };

  /**
   * Render sort icon for table headers
   */
  const renderSortIcon = (field: SortOptions['field']) => {
    if (sortOptions.field !== field) {
      return <ArrowUpDown size={14} className="sort-icon inactive" />;
    }
    return sortOptions.direction === 'asc' 
      ? <ArrowUp size={14} className="sort-icon active" />
      : <ArrowDown size={14} className="sort-icon active" />;
  };

  return (
    <div className="game-list-container">
      {/* Filters Section */}
      <div className="filters-section">
        {/* Search Input */}
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search games..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="search-input"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="filter-controls">
          <div className="filter-group">
            <Filter size={16} />
            <select
              value={filters.platform}
              onChange={(e) => handleFilterChange('platform', e.target.value)}
              className="filter-select"
            >
              <option value="All">All Platforms</option>
              {PLATFORM_OPTIONS.map(platform => (
                <option key={platform} value={platform}>{platform}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filters.playStatus}
              onChange={(e) => handleFilterChange('playStatus', e.target.value)}
              className="filter-select"
            >
              <option value="All">All Status</option>
              {PLAY_STATUS_OPTIONS.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filters.genre}
              onChange={(e) => handleFilterChange('genre', e.target.value)}
              className="filter-select"
            >
              <option value="All">All Genres</option>
              {GENRE_OPTIONS.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="sort-controls">
          <label>Sort by:</label>
          <select
            value={sortOptions.field}
            onChange={(e) => handleSortClick(e.target.value as SortOptions['field'])}
            className="sort-select"
          >
            <option value="dateAdded">Date Added</option>
            <option value="title">Title</option>
            <option value="rating">Rating</option>
            <option value="hoursPlayed">Hours Played</option>
            <option value="progress">Progress</option>
          </select>
          <button
            onClick={() => onSortChange({ 
              ...sortOptions, 
              direction: sortOptions.direction === 'asc' ? 'desc' : 'asc' 
            })}
            className="sort-direction-btn"
            title={`Sort ${sortOptions.direction === 'asc' ? 'descending' : 'ascending'}`}
          >
            {sortOptions.direction === 'asc' ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <span className="results-count">
          Showing {filteredGames.length} of {games.length} games
        </span>
      </div>

      {/* Empty State */}
      {filteredGames.length === 0 && (
        <div className="empty-state">
          <p>No games found matching your filters.</p>
          <p className="empty-hint">Try adjusting your search or filters.</p>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && filteredGames.length > 0 && (
        <div className="games-grid">
          {filteredGames.map(game => (
            <GameCard
              key={game.id}
              game={game}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && filteredGames.length > 0 && (
        <div className="games-table-container">
          <table className="games-table">
            <thead>
              <tr>
                <th 
                  onClick={() => handleSortClick('title')}
                  className="sortable"
                >
                  Title {renderSortIcon('title')}
                </th>
                <th>Platform</th>
                <th>Status</th>
                <th>Genres</th>
                <th 
                  onClick={() => handleSortClick('rating')}
                  className="sortable"
                >
                  Rating {renderSortIcon('rating')}
                </th>
                <th 
                  onClick={() => handleSortClick('progress')}
                  className="sortable"
                >
                  Progress {renderSortIcon('progress')}
                </th>
                <th 
                  onClick={() => handleSortClick('hoursPlayed')}
                  className="sortable"
                >
                  Hours {renderSortIcon('hoursPlayed')}
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredGames.map(game => (
                <GameTableRow
                  key={game.id}
                  game={game}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
