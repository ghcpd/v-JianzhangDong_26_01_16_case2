/**
 * GameCard Component
 * 
 * Displays a single game as a card in the grid view.
 * Shows game information with visual indicators for rating and progress.
 * 
 * Design Notes:
 * - Dark card background (#1e1e1e) with subtle border
 * - Neon cyan accent for progress bar
 * - Neon yellow/gold for star ratings
 * - Status badges with color coding
 * - Hover effects with glow and scale transform
 */

import React from 'react';
import { Edit, Trash2, Star, Clock, Calendar } from 'lucide-react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  onEdit: (game: Game) => void;
  onDelete: (game: Game) => void;
}

/**
 * Get status badge color class based on play status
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
 * Format date to readable string
 */
const formatDate = (dateString: string | null): string => {
  if (!dateString) return 'Never';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * GameCard Component
 * Renders a game as a visually rich card
 */
export const GameCard: React.FC<GameCardProps> = ({ game, onEdit, onDelete }) => {
  /**
   * Render star rating display
   */
  const renderRating = () => {
    const stars = [];
    const fullStars = Math.floor(game.rating);
    const hasHalf = game.rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} size={16} fill="currentColor" className="star-filled" />
        );
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <Star key={i} size={16} fill="currentColor" className="star-half" />
        );
      } else {
        stars.push(
          <Star key={i} size={16} className="star-empty" />
        );
      }
    }
    return stars;
  };

  return (
    <div className="game-card">
      {/* Card Header with Cover Image Placeholder */}
      <div className="card-header">
        {game.coverImage ? (
          <img 
            src={game.coverImage} 
            alt={`${game.title} cover`} 
            className="card-cover"
            onError={(e) => {
              // Fallback for broken images
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="card-cover-placeholder">
            <span className="cover-initial">{game.title.charAt(0).toUpperCase()}</span>
          </div>
        )}
        
        {/* Status Badge */}
        <span className={`status-badge ${getStatusColor(game.playStatus)}`}>
          {game.playStatus}
        </span>
      </div>

      {/* Card Body */}
      <div className="card-body">
        {/* Title */}
        <h3 className="card-title" title={game.title}>
          {game.title}
        </h3>

        {/* Platform */}
        <p className="card-platform">{game.platform}</p>

        {/* Genres */}
        <div className="card-genres">
          {game.genres.slice(0, 3).map(genre => (
            <span key={genre} className="genre-tag">{genre}</span>
          ))}
          {game.genres.length > 3 && (
            <span className="genre-tag more">+{game.genres.length - 3}</span>
          )}
        </div>

        {/* Rating */}
        <div className="card-rating">
          <div className="stars-container">
            {renderRating()}
          </div>
          <span className="rating-text">{game.rating.toFixed(1)}</span>
        </div>

        {/* Progress Bar */}
        <div className="card-progress">
          <div className="progress-header">
            <span className="progress-label">Progress</span>
            <span className="progress-value">{game.progress}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${game.progress}%` }}
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="card-stats">
          <div className="stat-item">
            <Clock size={14} />
            <span>{game.hoursPlayed}h played</span>
          </div>
          <div className="stat-item">
            <Calendar size={14} />
            <span>{formatDate(game.lastPlayed)}</span>
          </div>
        </div>

        {/* Notes Preview */}
        {game.notes && (
          <p className="card-notes" title={game.notes}>
            {game.notes.length > 80 ? `${game.notes.slice(0, 80)}...` : game.notes}
          </p>
        )}
      </div>

      {/* Card Actions */}
      <div className="card-actions">
        <button
          onClick={() => onEdit(game)}
          className="action-btn edit-btn"
          title="Edit game"
        >
          <Edit size={16} />
          Edit
        </button>
        <button
          onClick={() => onDelete(game)}
          className="action-btn delete-btn"
          title="Delete game"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
};
