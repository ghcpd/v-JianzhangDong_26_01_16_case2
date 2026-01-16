import React from 'react';
import { Game } from '../types/Game';

interface DeleteConfirmationProps {
  game: Game;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * DeleteConfirmation Component
 * Modal dialog to confirm game deletion
 * Prevents accidental deletions with clear warning
 */
const DeleteConfirmation: React.FC<DeleteConfirmationProps> = ({ game, onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content delete-modal">
        <div className="modal-icon">⚠️</div>
        <h2 className="modal-title">Delete Game?</h2>
        <p className="modal-message">
          Are you sure you want to delete <strong>"{game.title}"</strong>?
        </p>
        <p className="modal-warning">
          This action cannot be undone.
        </p>
        
        <div className="modal-actions">
          <button 
            onClick={onCancel}
            className="btn-cancel"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="btn-delete"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
