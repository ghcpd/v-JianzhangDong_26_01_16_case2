/**
 * Header Component
 * 
 * The main navigation header for the application.
 * Provides navigation between views and controls for view mode switching.
 * 
 * Design Notes:
 * - Uses a gradient background with neon accent colors
 * - Fixed position for persistent navigation
 * - Responsive layout with flexbox
 */

import React from 'react';
import { Gamepad2, LayoutGrid, Table, BarChart3, Plus } from 'lucide-react';
import { ViewMode } from '../types';

interface HeaderProps {
  activeView: 'list' | 'dashboard' | 'add' | 'edit';
  onNavigate: (view: 'list' | 'dashboard' | 'add' | 'edit') => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

/**
 * Header component with navigation and view controls
 */
export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigate,
  viewMode,
  onViewModeChange,
}) => {
  return (
    <header className="header">
      {/* Logo and Brand */}
      <div className="header-brand">
        <Gamepad2 className="header-logo" size={32} />
        <h1 className="header-title">Game Collection Tracker</h1>
      </div>

      {/* Navigation Links */}
      <nav className="header-nav">
        <button
          className={`nav-button ${activeView === 'list' ? 'active' : ''}`}
          onClick={() => onNavigate('list')}
          aria-label="View game collection"
        >
          <LayoutGrid size={18} />
          <span>Collection</span>
        </button>
        
        <button
          className={`nav-button ${activeView === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
          aria-label="View dashboard"
        >
          <BarChart3 size={18} />
          <span>Dashboard</span>
        </button>
        
        <button
          className={`nav-button primary ${activeView === 'add' ? 'active' : ''}`}
          onClick={() => onNavigate('add')}
          aria-label="Add new game"
        >
          <Plus size={18} />
          <span>Add Game</span>
        </button>
      </nav>

      {/* View Mode Toggle (only visible on list view) */}
      {activeView === 'list' && (
        <div className="view-mode-toggle">
          <button
            className={`toggle-button ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
            title="Grid View"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            className={`toggle-button ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => onViewModeChange('table')}
            aria-label="Table view"
            title="Table View"
          >
            <Table size={18} />
          </button>
        </div>
      )}
    </header>
  );
};
