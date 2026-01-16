import { useMemo, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { FiltersBar } from './components/FiltersBar';
import { GameForm, mapFormToGame, type GameFormData } from './components/GameForm';
import { GameList } from './components/GameList';
import type { Game } from './types';

const seedGames: Game[] = [
  {
    id: 'g1',
    title: 'Hades II',
    platform: 'PC',
    genres: ['Rogue-lite', 'Action'],
    status: 'Currently Playing',
    rating: 9.2,
    progress: 48,
    notes: 'Daily runs, testing new boons and weapon aspects.',
    hours: 28,
    addedAt: '2025-12-05T00:00:00.000Z',
    lastPlayed: '2026-01-14T00:00:00.000Z'
  },
  {
    id: 'g2',
    title: 'Baldur\'s Gate 3',
    platform: 'PC',
    genres: ['RPG', 'Story'],
    status: 'Played',
    rating: 9.6,
    progress: 100,
    notes: 'Finished main campaign with friends; planning Dark Urge run.',
    hours: 140,
    addedAt: '2025-06-18T00:00:00.000Z',
    lastPlayed: '2025-12-27T00:00:00.000Z'
  },
  {
    id: 'g3',
    title: 'Animal Crossing: New Horizons',
    platform: 'Switch',
    genres: ['Simulation', 'Cozy'],
    status: 'Played',
    rating: 8.3,
    progress: 92,
    notes: 'Co-op island with partner; weekly maintenance.',
    hours: 210,
    addedAt: '2024-04-01T00:00:00.000Z',
    lastPlayed: '2025-11-12T00:00:00.000Z'
  },
  {
    id: 'g4',
    title: 'Elden Ring',
    platform: 'PS5',
    genres: ['Action', 'Souls-like'],
    status: 'Played',
    rating: 9.7,
    progress: 100,
    notes: 'Completed base game; DLC queued.',
    hours: 115,
    addedAt: '2024-10-10T00:00:00.000Z',
    lastPlayed: '2025-03-20T00:00:00.000Z'
  },
  {
    id: 'g5',
    title: 'Stardew Valley',
    platform: 'PC',
    genres: ['Simulation', 'Cozy'],
    status: 'Currently Playing',
    rating: 8.8,
    progress: 76,
    notes: 'Year 3 farm, focusing on perfection path.',
    hours: 96,
    addedAt: '2025-01-14T00:00:00.000Z',
    lastPlayed: '2026-01-09T00:00:00.000Z'
  },
  {
    id: 'g6',
    title: 'Sifu',
    platform: 'PC',
    genres: ['Action', 'Fighting'],
    status: 'Want to Play',
    rating: 0,
    progress: 0,
    notes: 'Queued after finishing current action backlog.',
    hours: 0,
    addedAt: '2026-01-02T00:00:00.000Z',
    lastPlayed: '2026-01-02T00:00:00.000Z'
  },
  {
    id: 'g7',
    title: 'Slay the Spire',
    platform: 'PC',
    genres: ['Rogue-lite', 'Card'],
    status: 'Played',
    rating: 9,
    progress: 100,
    notes: 'All characters A20; daily climbs casually.',
    hours: 185,
    addedAt: '2023-07-15T00:00:00.000Z',
    lastPlayed: '2025-08-18T00:00:00.000Z'
  }
];

const defaultFilters = {
  search: '',
  status: 'all' as const,
  sort: 'recent' as const
};

type Filters = typeof defaultFilters;

function makeId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `g-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

export default function App() {
  const [games, setGames] = useState<Game[]>(seedGames);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [editing, setEditing] = useState<Game | null>(null);

  const filteredGames = useMemo(() => {
    const normalizedSearch = filters.search.toLowerCase();
    const filtered = games.filter((game) => {
      const matchesSearch =
        game.title.toLowerCase().includes(normalizedSearch) ||
        game.platform.toLowerCase().includes(normalizedSearch) ||
        game.genres.some((g) => g.toLowerCase().includes(normalizedSearch));
      const matchesStatus = filters.status === 'all' ? true : game.status === filters.status;
      return matchesSearch && matchesStatus;
    });

    return filtered.sort((a, b) => {
      if (filters.sort === 'rating') return b.rating - a.rating;
      if (filters.sort === 'progress') return b.progress - a.progress;
      if (filters.sort === 'title') return a.title.localeCompare(b.title);
      return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
    });
  }, [games, filters]);

  const dashboard = useMemo(() => {
    const total = games.length;
    const played = games.filter((g) => g.status === 'Played').length;
    const backlog = games.filter((g) => g.status === 'Want to Play').length;
    const playing = games.filter((g) => g.status === 'Currently Playing').length;
    const avgRating =
      games.filter((g) => g.rating > 0).reduce((sum, g) => sum + g.rating, 0) /
        Math.max(1, games.filter((g) => g.rating > 0).length) || 0;
    const avgProgress =
      games.reduce((sum, g) => sum + g.progress, 0) / Math.max(1, games.length);

    const genreCount = new Map<string, number>();
    games.forEach((g) => {
      g.genres.forEach((genre) => {
        genreCount.set(genre, (genreCount.get(genre) ?? 0) + 1);
      });
    });
    const genreEntries = Array.from(genreCount.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const maxGenreCount = Math.max(1, genreEntries[0]?.[1] ?? 1);
    const genreDistribution = genreEntries.map(([label, value]) => ({
      label,
      value: Number(((value / maxGenreCount) * 100).toFixed(1)),
      display: `${value}`
    }));

    const sortedByHours = [...games].sort((a, b) => b.hours - a.hours).slice(0, 6);
    const maxHours = Math.max(1, sortedByHours[0]?.hours ?? 1);
    const playtime = sortedByHours.map((g) => ({
      label: g.title,
      value: Number(((g.hours / maxHours) * 100).toFixed(1)),
      display: `${g.hours}`
    }));

    return { stats: { total, played, backlog, playing, avgRating, avgProgress }, genreDistribution, playtime };
  }, [games]);

  function handleSubmit(data: GameFormData) {
    if (editing) {
      setGames((prev) =>
        prev.map((game) => (game.id === editing.id ? mapFormToGame(data, editing.id, game) : game))
      );
      setEditing(null);
    } else {
      const newGame = mapFormToGame(data, makeId());
      setGames((prev) => [newGame, ...prev]);
    }
  }

  function handleDelete(id: string) {
    const target = games.find((g) => g.id === id);
    const confirmed = window.confirm(
      `Delete "${target?.title ?? 'this game'}"? This cannot be undone.`
    );
    if (confirmed) {
      setGames((prev) => prev.filter((g) => g.id !== id));
      if (editing?.id === id) {
        setEditing(null);
      }
    }
  }

  function handleEdit(game: Game) {
    setEditing(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="grid" style={{ gap: 18 }}>
      <header className="card" style={{ display: 'grid', gap: 10 }}>
        <div className="flex-between" style={{ gap: 12 }}>
          <div>
            <p className="badge">Personal Playbook</p>
            <h1 style={{ margin: '6px 0 4px 0', fontSize: 30 }}>Game Collection & Play Tracker</h1>
            <p className="small">
              Track backlog health, capture ratings, and watch neon charts react as you log progress.
            </p>
          </div>
          <div className="stat-card" style={{ minWidth: 200 }}>
            <div className="small" style={{ color: 'var(--muted)', marginBottom: 4 }}>Library Size</div>
            <div className="stat-value" style={{ color: 'var(--neon-green)' }}>{games.length}</div>
            <div className="small">Including played, current, and backlog.</div>
          </div>
        </div>
      </header>

      <GameForm editingGame={editing} onSubmit={handleSubmit} onCancelEdit={() => setEditing(null)} />

      <Dashboard
        stats={dashboard.stats}
        genreDistribution={dashboard.genreDistribution}
        playtime={dashboard.playtime}
      />

      <FiltersBar filters={filters} onChange={setFilters} />

      <GameList games={filteredGames} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
