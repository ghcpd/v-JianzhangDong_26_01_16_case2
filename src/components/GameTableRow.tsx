/**
 * GameTableRow Component
 * 
 * Displays a single game as a row in the table view.
 * Compact layout optimized for scanning many games at once.
 * 
 * Design Notes:
 * - Minimal styling for dense information display
 * - Hover state with subtle background change
 * - Inline action buttons
 * - Progress shown as mini bar
 */

import React from 'react';
import { Edit, Trash2, Star } from 'lucide-react';
import { Game } from '../types';

interface GameTableRowProps {
  game: Game;
  onEdit: (game: Game) => void;
  onDelete: (game: Game) => void;
}

/**
 * Get status badge color class
 */
const getStatusColor = (status: string): string => {
  switch (status) {
    case 'Played':
      return 'status-played';
    case 'Currently Playing':
      return 'status-playing';
    case 'Want to Play':
      return 'status-want';
    default:
      return '';
  }
};

/**
 * GameTableRow Component
 * Renders a game as a table row
 */
export const GameTableRow: React.FC<GameTableRowProps> = ({ game, onEdit, onDelete }) => {
  /**
   * Render compact star rating
   */
  const renderRating = () => {
    return (
      <div className="table-rating">
        <Star size={14} fill="currentColor" className="star-icon" />
        <span>{game.rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <tr className="game-table-row">
      {/* Title */}
      <td className="cell-title">
        <span className="game-title">{game.title}</span>
      </td>

      {/* Platform */}
      <td className="cell-platform">
        <span className="platform-text">{game.platform}</span>
      </td>

      {/* Status */}
      <td className="cell-status">
        <span className={`status-badge-small ${getStatusColor(game.playStatus)}`}>
          {game.playStatus}
        </span>
      </td>

      {/* Genres */}
      <td className="cell-genres">
        <div className="genres-compact">
          {game.genres.slice(0, 2).map(genre => (
            <span key={genre} className="genre-tag-small">{genre}</span>
          ))}
          {game.genres.length > 2 && (
            <span className="genre-more">+{game.genres.length - 2}</span>
          )}
        </div>
      </td>

      {/* Rating */}
      <td className="cell-rating">
        {renderRating()}
      </td>

      {/* Progress */}
      <td className="cell-progress">
        <div className="progress-mini">
          <div className="progress-bar-mini">
            <div 
              className="progress-fill-mini" 
              style={{ width: `${game.progress}%` }}
            />
          </div>
          <span className="progress-text">{game.progress}%</span>
        </div>
      </td>

      {/* Hours */}
      <td className="cell-hours">
        <span>{game.hoursPlayed}h</span>
      </td>

      {/* Actions */}
      <td className="cell-actions">
        <div className="table-actions">
          <button
            onClick={() => onEdit(game)}
            className="table-action-btn edit"
            title="Edit game"
          >
            <Edit size={14} />
          </button>
          <button
            onClick={() => onDelete(game)}
            className="table-action-btn delete"
            title="Delete game"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
};
