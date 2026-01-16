import React from 'react';
import { Game } from '../types/Game';

interface GameCardProps {
  game: Game;
  onEdit: () => void;
  onDelete: () => void;
}

/**
 * GameCard Component
 * Individual game display card with all game information
 * Includes progress bar, rating display, and action buttons
 */
const GameCard: React.FC<GameCardProps> = ({ game, onEdit, onDelete }) => {
  /**
   * Get status badge color based on play status
   */
  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'Played':
        return '#00ff88';
      case 'Currently Playing':
        return '#00d4ff';
      case 'Want to Play':
        return '#ff00ff';
      default:
        return '#888';
    }
  };

  /**
   * Render star rating display
   */
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 10 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="star-rating">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="star full">⭐</span>
        ))}
        {hasHalfStar && <span className="star half">⭐</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="star empty">☆</span>
        ))}
        <span className="rating-value">{rating.toFixed(1)}/10</span>
      </div>
    );
  };

  return (
    <div className="game-card">
      {/* Card Header */}
      <div className="game-card-header">
        <h3 className="game-title">{game.title}</h3>
        <div 
          className="status-badge"
          style={{ backgroundColor: getStatusColor(game.playStatus) }}
        >
          {game.playStatus}
        </div>
      </div>

      {/* Platform and Genres */}
      <div className="game-meta">
        <div className="platform">
          <span className="meta-icon">🎮</span>
          <span>{game.platform}</span>
        </div>
        <div className="genres">
          {game.genres.map(genre => (
            <span key={genre} className="genre-tag">{genre}</span>
          ))}
        </div>
      </div>

      {/* Rating */}
      {game.rating > 0 && (
        <div className="game-rating">
          {renderStars(game.rating)}
        </div>
      )}

      {/* Progress Bar */}
      {game.progress > 0 && (
        <div className="progress-section">
          <div className="progress-label">
            <span>Progress</span>
            <span className="progress-value">{game.progress}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${game.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Hours Played */}
      {game.hoursPlayed > 0 && (
        <div className="hours-played">
          <span className="meta-icon">⏱️</span>
          <span>{game.hoursPlayed} hours played</span>
        </div>
      )}

      {/* Notes */}
      {game.notes && (
        <div className="game-notes">
          <p>{game.notes}</p>
        </div>
      )}

      {/* Date Added */}
      <div className="game-footer">
        <span className="date-added">Added: {game.dateAdded}</span>
      </div>

      {/* Action Buttons */}
      <div className="game-actions">
        <button
          onClick={onEdit}
          className="action-btn edit-btn"
          title="Edit Game"
        >
          ✏️ Edit
        </button>
        <button
          onClick={onDelete}
          className="action-btn delete-btn"
          title="Delete Game"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default GameCard;
