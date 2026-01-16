/**
 * ConfirmModal Component
 * 
 * A reusable modal dialog for confirmation actions.
 * Used primarily for delete confirmations to prevent accidental data loss.
 * 
 * Design Notes:
 * - Overlay with backdrop blur for focus
 * - Centered modal with animation
 * - Danger variant uses red accent color
 * - Accessible with keyboard support
 */

import React, { useEffect, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: 'danger' | 'warning' | 'default';
}

/**
 * ConfirmModal Component
 * Displays a confirmation dialog with customizable content
 */
export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  variant = 'default',
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  /**
   * Handle keyboard events for accessibility
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };

    // Focus the confirm button when modal opens
    confirmButtonRef.current?.focus();

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  /**
   * Handle backdrop click
   */
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  // Don't render if not open
  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay" 
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={`modal-container ${variant}`} ref={modalRef}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            {variant === 'danger' && (
              <AlertTriangle className="modal-icon danger" size={24} />
            )}
            {variant === 'warning' && (
              <AlertTriangle className="modal-icon warning" size={24} />
            )}
            <h2 id="modal-title" className="modal-title">{title}</h2>
          </div>
          <button 
            onClick={onCancel} 
            className="modal-close-btn"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <p className="modal-message">{message}</p>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <button 
            onClick={onCancel} 
            className="btn btn-secondary"
          >
            {cancelLabel}
          </button>
          <button
            ref={confirmButtonRef}
            onClick={onConfirm}
            className={`btn btn-${variant === 'danger' ? 'danger' : 'primary'}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
