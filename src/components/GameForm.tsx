/**
 * GameForm Component
 * 
 * A comprehensive form for adding and editing games in the collection.
 * Supports all game properties including multi-select genres.
 * 
 * Features:
 * - Form validation with error messages
 * - Star rating input
 * - Progress slider with visual feedback
 * - Multi-select genre picker
 * - Responsive layout
 * 
 * Design Notes:
 * - Card-based layout with dark background
 * - Neon accent colors for interactive elements
 * - Clear visual hierarchy with labeled sections
 */

import React, { useState, useCallback } from 'react';
import { Save, X, Star, StarOff } from 'lucide-react';
import { 
  Game, 
  GameFormData, 
  GameGenre, 
  GENRE_OPTIONS, 
  PLATFORM_OPTIONS, 
  PLAY_STATUS_OPTIONS 
} from '../types';

interface GameFormProps {
  mode: 'add' | 'edit';
  initialData?: Game;
  onSubmit: (data: GameFormData) => void;
  onCancel: () => void;
}

/**
 * Initial form state for new games
 */
const defaultFormData: GameFormData = {
  title: '',
  platform: 'PC',
  genres: [],
  playStatus: 'Want to Play',
  rating: 0,
  progress: 0,
  notes: '',
  hoursPlayed: 0,
  lastPlayed: null,
  coverImage: '',
};

/**
 * GameForm Component
 * Handles both adding new games and editing existing ones
 */
export const GameForm: React.FC<GameFormProps> = ({
  mode,
  initialData,
  onSubmit,
  onCancel,
}) => {
  // Initialize form state from initial data or defaults
  const [formData, setFormData] = useState<GameFormData>(() => {
    if (initialData) {
      return {
        title: initialData.title,
        platform: initialData.platform,
        genres: initialData.genres,
        playStatus: initialData.playStatus,
        rating: initialData.rating,
        progress: initialData.progress,
        notes: initialData.notes,
        hoursPlayed: initialData.hoursPlayed,
        lastPlayed: initialData.lastPlayed,
        coverImage: initialData.coverImage || '',
      };
    }
    return defaultFormData;
  });

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  /**
   * Handle text/select input changes
   */
  const handleInputChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when field is modified
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  /**
   * Handle number input changes
   */
  const handleNumberChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    const numValue = parseFloat(value) || 0;
    setFormData(prev => ({ ...prev, [name]: numValue }));
  }, []);

  /**
   * Handle genre multi-select toggle
   */
  const handleGenreToggle = useCallback((genre: GameGenre) => {
    setFormData(prev => {
      const genres = prev.genres.includes(genre)
        ? prev.genres.filter(g => g !== genre)
        : [...prev.genres, genre];
      return { ...prev, genres };
    });
    if (errors.genres) {
      setErrors(prev => ({ ...prev, genres: '' }));
    }
  }, [errors.genres]);

  /**
   * Handle star rating click
   */
  const handleRatingClick = useCallback((rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
  }, []);

  /**
   * Validate form data
   */
  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Game title is required';
    }

    if (formData.genres.length === 0) {
      newErrors.genres = 'Please select at least one genre';
    }

    if (formData.hoursPlayed < 0) {
      newErrors.hoursPlayed = 'Hours played cannot be negative';
    }

    if (formData.progress < 0 || formData.progress > 100) {
      newErrors.progress = 'Progress must be between 0 and 100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
      console.log(`[GameForm] ${mode === 'add' ? 'Adding' : 'Updating'} game:`, formData.title);
    }
  }, [formData, mode, onSubmit, validateForm]);

  /**
   * Render star rating input
   */
  const renderRatingInput = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const isFilled = formData.rating >= i;
      const isHalf = formData.rating >= i - 0.5 && formData.rating < i;
      
      stars.push(
        <button
          key={i}
          type="button"
          className={`star-button ${isFilled ? 'filled' : ''} ${isHalf ? 'half' : ''}`}
          onClick={() => handleRatingClick(i)}
          onContextMenu={(e) => {
            e.preventDefault();
            handleRatingClick(i - 0.5);
          }}
          title={`${i} stars (right-click for ${i - 0.5})`}
        >
          {isFilled || isHalf ? (
            <Star size={24} fill="currentColor" />
          ) : (
            <StarOff size={24} />
          )}
        </button>
      );
    }
    return stars;
  };

  return (
    <div className="form-container">
      <div className="form-card">
        {/* Form Header */}
        <div className="form-header">
          <h2>{mode === 'add' ? 'Add New Game' : 'Edit Game'}</h2>
          <p className="form-subtitle">
            {mode === 'add' 
              ? 'Add a new game to your collection' 
              : 'Update game information'}
          </p>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="game-form">
          {/* Title Input */}
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Game Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="Enter game title..."
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          {/* Platform & Play Status Row */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="platform" className="form-label">Platform</label>
              <select
                id="platform"
                name="platform"
                value={formData.platform}
                onChange={handleInputChange}
                className="form-select"
              >
                {PLATFORM_OPTIONS.map(platform => (
                  <option key={platform} value={platform}>{platform}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="playStatus" className="form-label">Play Status</label>
              <select
                id="playStatus"
                name="playStatus"
                value={formData.playStatus}
                onChange={handleInputChange}
                className="form-select"
              >
                {PLAY_STATUS_OPTIONS.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Genre Multi-Select */}
          <div className="form-group">
            <label className="form-label">
              Genres <span className="required">*</span>
            </label>
            <div className="genre-grid">
              {GENRE_OPTIONS.map(genre => (
                <button
                  key={genre}
                  type="button"
                  className={`genre-chip ${formData.genres.includes(genre) ? 'selected' : ''}`}
                  onClick={() => handleGenreToggle(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
            {errors.genres && <span className="error-message">{errors.genres}</span>}
          </div>

          {/* Rating Input */}
          <div className="form-group">
            <label className="form-label">Rating</label>
            <div className="rating-input">
              {renderRatingInput()}
              <span className="rating-value">{formData.rating} / 5</span>
            </div>
            <p className="form-hint">Click for full stars, right-click for half stars</p>
          </div>

          {/* Progress & Hours Row */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="progress" className="form-label">
                Progress: {formData.progress}%
              </label>
              <input
                type="range"
                id="progress"
                name="progress"
                min="0"
                max="100"
                value={formData.progress}
                onChange={handleNumberChange}
                className="form-range"
              />
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${formData.progress}%` }}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="hoursPlayed" className="form-label">Hours Played</label>
              <input
                type="number"
                id="hoursPlayed"
                name="hoursPlayed"
                min="0"
                step="0.5"
                value={formData.hoursPlayed}
                onChange={handleNumberChange}
                className="form-input"
              />
              {errors.hoursPlayed && (
                <span className="error-message">{errors.hoursPlayed}</span>
              )}
            </div>
          </div>

          {/* Last Played Date */}
          <div className="form-group">
            <label htmlFor="lastPlayed" className="form-label">Last Played</label>
            <input
              type="date"
              id="lastPlayed"
              name="lastPlayed"
              value={formData.lastPlayed?.split('T')[0] || ''}
              onChange={(e) => {
                const value = e.target.value;
                setFormData(prev => ({
                  ...prev,
                  lastPlayed: value ? new Date(value).toISOString() : null,
                }));
              }}
              className="form-input"
            />
          </div>

          {/* Notes Textarea */}
          <div className="form-group">
            <label htmlFor="notes" className="form-label">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              className="form-textarea"
              placeholder="Add any notes about this game..."
              rows={4}
            />
          </div>

          {/* Cover Image URL */}
          <div className="form-group">
            <label htmlFor="coverImage" className="form-label">Cover Image URL</label>
            <input
              type="url"
              id="coverImage"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleInputChange}
              className="form-input"
              placeholder="https://example.com/cover.jpg"
            />
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
            >
              <X size={18} />
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              {mode === 'add' ? 'Add Game' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
