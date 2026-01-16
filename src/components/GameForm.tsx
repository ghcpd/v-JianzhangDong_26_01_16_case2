import React, { useState } from 'react';
import { Game } from '../types/Game';

interface GameFormProps {
  game: Game | null;
  onSave: (game: Omit<Game, 'id' | 'dateAdded'> | Game) => void;
  onCancel: () => void;
}

/**
 * GameForm Component
 * Form for adding new games or editing existing ones
 * Includes validation and multi-genre selection
 */
const GameForm: React.FC<GameFormProps> = ({ game, onSave, onCancel }) => {
  // Common game genres
  const availableGenres = [
    'Action', 'Adventure', 'RPG', 'Strategy', 'Simulation', 'Sports',
    'Racing', 'Platformer', 'Puzzle', 'Fighting', 'Shooter', 'Horror',
    'Survival', 'Stealth', 'Metroidvania', 'Roguelike', 'Indie', 'MMO',
    'MOBA', 'Battle Royale', 'Sci-Fi', 'Fantasy', 'Historical'
  ];

  // Initialize form state
  const [formData, setFormData] = useState({
    title: game?.title || '',
    platform: game?.platform || '',
    genres: game?.genres || [],
    playStatus: game?.playStatus || 'Want to Play',
    rating: game?.rating || 0,
    progress: game?.progress || 0,
    notes: game?.notes || '',
    hoursPlayed: game?.hoursPlayed || 0
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  /**
   * Validate form data
   */
  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.platform.trim()) {
      newErrors.platform = 'Platform is required';
    }

    if (formData.genres.length === 0) {
      newErrors.genres = 'Select at least one genre';
    }

    if (formData.rating < 0 || formData.rating > 10) {
      newErrors.rating = 'Rating must be between 0 and 10';
    }

    if (formData.progress < 0 || formData.progress > 100) {
      newErrors.progress = 'Progress must be between 0 and 100';
    }

    if (formData.hoursPlayed < 0) {
      newErrors.hoursPlayed = 'Hours played cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      if (game) {
        // Update existing game
        onSave({
          ...game,
          ...formData
        });
      } else {
        // Add new game
        onSave(formData);
      }
    }
  };

  /**
   * Toggle genre selection
   */
  const toggleGenre = (genre: string) => {
    if (formData.genres.includes(genre)) {
      setFormData({
        ...formData,
        genres: formData.genres.filter(g => g !== genre)
      });
    } else {
      setFormData({
        ...formData,
        genres: [...formData.genres, genre]
      });
    }
  };

  /**
   * Update form field
   */
  const updateField = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
    // Clear error for this field
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <div className="game-form-container">
      <form className="game-form" onSubmit={handleSubmit}>
        <h2 className="form-title">
          {game ? '✏️ Edit Game' : '➕ Add New Game'}
        </h2>

        {/* Title */}
        <div className="form-group">
          <label htmlFor="title">Game Title *</label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="Enter game title..."
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        {/* Platform */}
        <div className="form-group">
          <label htmlFor="platform">Platform *</label>
          <input
            id="platform"
            type="text"
            value={formData.platform}
            onChange={(e) => updateField('platform', e.target.value)}
            placeholder="e.g., PC, PlayStation 5, Nintendo Switch..."
            className={errors.platform ? 'input-error' : ''}
          />
          {errors.platform && <span className="error-message">{errors.platform}</span>}
        </div>

        {/* Genres */}
        <div className="form-group">
          <label>Genres * (Select one or more)</label>
          <div className="genre-selection">
            {availableGenres.map(genre => (
              <button
                key={genre}
                type="button"
                className={`genre-btn ${formData.genres.includes(genre) ? 'selected' : ''}`}
                onClick={() => toggleGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
          {errors.genres && <span className="error-message">{errors.genres}</span>}
        </div>

        {/* Play Status */}
        <div className="form-group">
          <label htmlFor="playStatus">Play Status *</label>
          <select
            id="playStatus"
            value={formData.playStatus}
            onChange={(e) => updateField('playStatus', e.target.value)}
          >
            <option value="Want to Play">Want to Play</option>
            <option value="Currently Playing">Currently Playing</option>
            <option value="Played">Played</option>
          </select>
        </div>

        {/* Rating and Progress Row */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="rating">Rating (0-10)</label>
            <input
              id="rating"
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.rating}
              onChange={(e) => updateField('rating', parseFloat(e.target.value))}
              className={errors.rating ? 'input-error' : ''}
            />
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="progress">Progress (%)</label>
            <input
              id="progress"
              type="number"
              min="0"
              max="100"
              value={formData.progress}
              onChange={(e) => updateField('progress', parseInt(e.target.value))}
              className={errors.progress ? 'input-error' : ''}
            />
            {errors.progress && <span className="error-message">{errors.progress}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="hoursPlayed">Hours Played</label>
            <input
              id="hoursPlayed"
              type="number"
              min="0"
              value={formData.hoursPlayed}
              onChange={(e) => updateField('hoursPlayed', parseInt(e.target.value))}
              className={errors.hoursPlayed ? 'input-error' : ''}
            />
            {errors.hoursPlayed && <span className="error-message">{errors.hoursPlayed}</span>}
          </div>
        </div>

        {/* Notes */}
        <div className="form-group">
          <label htmlFor="notes">Notes (Optional)</label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder="Your thoughts, impressions, or reminders..."
            rows={4}
          />
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn-cancel">
            ❌ Cancel
          </button>
          <button type="submit" className="btn-submit">
            {game ? '💾 Save Changes' : '➕ Add Game'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default GameForm;
