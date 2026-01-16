/**
 * TypeScript Type Definitions for Game Collection Tracker
 * 
 * This file contains all the interfaces and types used throughout the application.
 * Centralizing types ensures consistency and makes the codebase easier to maintain.
 */

/**
 * Play Status Enum
 * Represents the current play status of a game
 */
export type PlayStatus = 'Played' | 'Want to Play' | 'Currently Playing';

/**
 * Available game genres
 * Common game genres for categorization
 */
export type GameGenre = 
  | 'Action'
  | 'Adventure'
  | 'RPG'
  | 'Strategy'
  | 'Simulation'
  | 'Sports'
  | 'Racing'
  | 'Puzzle'
  | 'Horror'
  | 'Fighting'
  | 'Platformer'
  | 'Shooter'
  | 'Indie'
  | 'MMO'
  | 'Other';

/**
 * Gaming platforms
 * Common gaming platforms for game categorization
 */
export type GamePlatform = 
  | 'PC'
  | 'PlayStation 5'
  | 'PlayStation 4'
  | 'Xbox Series X/S'
  | 'Xbox One'
  | 'Nintendo Switch'
  | 'Mobile'
  | 'Steam Deck'
  | 'Other';

/**
 * Game Interface
 * Core data model for a game entry in the collection
 */
export interface Game {
  id: string;                    // Unique identifier (UUID)
  title: string;                 // Game title
  platform: GamePlatform;        // Gaming platform
  genres: GameGenre[];           // Array of genres (multi-select)
  playStatus: PlayStatus;        // Current play status
  rating: number;                // Rating from 0-5 (supports decimals)
  progress: number;              // Completion progress 0-100%
  notes: string;                 // Optional notes about the game
  hoursPlayed: number;           // Hours spent playing
  dateAdded: string;             // ISO date string when game was added
  lastPlayed: string | null;     // ISO date string of last play session
  coverImage?: string;           // Optional cover image URL
}

/**
 * Form data for creating/editing a game
 * Omits auto-generated fields like id and dateAdded
 */
export interface GameFormData {
  title: string;
  platform: GamePlatform;
  genres: GameGenre[];
  playStatus: PlayStatus;
  rating: number;
  progress: number;
  notes: string;
  hoursPlayed: number;
  lastPlayed: string | null;
  coverImage?: string;
}

/**
 * Filter options for game list
 */
export interface GameFilters {
  search: string;                // Search query for title
  platform: GamePlatform | 'All';
  playStatus: PlayStatus | 'All';
  genre: GameGenre | 'All';
}

/**
 * Sort options for game list
 */
export interface SortOptions {
  field: 'title' | 'rating' | 'dateAdded' | 'hoursPlayed' | 'progress';
  direction: 'asc' | 'desc';
}

/**
 * Dashboard statistics
 */
export interface DashboardStats {
  totalGames: number;
  playedCount: number;
  wantToPlayCount: number;
  currentlyPlayingCount: number;
  averageRating: number;
  totalHoursPlayed: number;
  genreDistribution: { name: string; value: number }[];
  platformDistribution: { name: string; value: number }[];
  monthlyPlaytime: { month: string; hours: number }[];
}

/**
 * Modal state for confirmation dialogs
 */
export interface ConfirmModalState {
  isOpen: boolean;
  gameId: string | null;
  gameTitle: string;
}

/**
 * View mode for game list
 */
export type ViewMode = 'grid' | 'table';

/**
 * Available genre options (for dropdowns)
 */
export const GENRE_OPTIONS: GameGenre[] = [
  'Action',
  'Adventure',
  'RPG',
  'Strategy',
  'Simulation',
  'Sports',
  'Racing',
  'Puzzle',
  'Horror',
  'Fighting',
  'Platformer',
  'Shooter',
  'Indie',
  'MMO',
  'Other',
];

/**
 * Available platform options (for dropdowns)
 */
export const PLATFORM_OPTIONS: GamePlatform[] = [
  'PC',
  'PlayStation 5',
  'PlayStation 4',
  'Xbox Series X/S',
  'Xbox One',
  'Nintendo Switch',
  'Mobile',
  'Steam Deck',
  'Other',
];

/**
 * Play status options (for dropdowns)
 */
export const PLAY_STATUS_OPTIONS: PlayStatus[] = [
  'Played',
  'Want to Play',
  'Currently Playing',
];
