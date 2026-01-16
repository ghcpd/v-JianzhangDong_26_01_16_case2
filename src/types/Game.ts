/**
 * Game Interface
 * Defines the structure of a game in the collection
 */
export interface Game {
  id: string;
  title: string;
  platform: string;
  genres: string[];
  playStatus: 'Played' | 'Want to Play' | 'Currently Playing';
  rating: number; // 0-10 scale
  progress: number; // 0-100 percentage
  notes: string;
  dateAdded: string;
  hoursPlayed: number;
}

/**
 * Filter Options Interface
 * Used for filtering the game list
 */
export interface FilterOptions {
  searchTerm: string;
  playStatus: string;
  genre: string;
  sortBy: 'title' | 'rating' | 'dateAdded' | 'hoursPlayed';
  sortOrder: 'asc' | 'desc';
}
