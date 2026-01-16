export type GameStatus = 'Played' | 'Want to Play' | 'Currently Playing';

export type Game = {
  id: string;
  title: string;
  platform: string;
  genres: string[];
  status: GameStatus;
  rating: number; // 0 - 10 scale
  progress: number; // percent complete
  notes?: string;
  hours: number; // estimated play hours
  addedAt: string; // ISO date string
  lastPlayed?: string; // ISO date string
};
