import { useEffect, useMemo, useState } from 'react';
import type { Game, GameStatus } from '../types';

export type GameFormData = {
  title: string;
  platform: string;
  genresText: string;
  status: GameStatus;
  rating: number;
  progress: number;
  notes: string;
  hours: number;
};

const emptyForm: GameFormData = {
  title: '',
  platform: '',
  genresText: '',
  status: 'Want to Play',
  rating: 7,
  progress: 0,
  notes: '',
  hours: 0
};

function parseGenres(input: string): string[] {
  return input
    .split(',')
    .map((g) => g.trim())
    .filter(Boolean);
}

type GameFormProps = {
  editingGame: Game | null;
  onSubmit: (data: GameFormData) => void;
  onCancelEdit: () => void;
};

export function GameForm({ editingGame, onSubmit, onCancelEdit }: GameFormProps) {
  const [form, setForm] = useState<GameFormData>(emptyForm);

  useEffect(() => {
    if (editingGame) {
      setForm({
        title: editingGame.title,
        platform: editingGame.platform,
        genresText: editingGame.genres.join(', '),
        status: editingGame.status,
        rating: editingGame.rating,
        progress: editingGame.progress,
        notes: editingGame.notes ?? '',
        hours: editingGame.hours
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingGame]);

  const friendlyTitle = useMemo(
    () => (editingGame ? 'Edit Game Details' : 'Add a Game'),
    [editingGame]
  );

  function handleChange<K extends keyof GameFormData>(key: K, value: GameFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <div className="card">
      <div className="flex-between" style={{ marginBottom: 12 }}>
        <div>
          <p className="badge">Action</p>
          <h2 className="section-title" style={{ marginTop: 8 }}>{friendlyTitle}</h2>
          <p className="small">Add new titles or update progress, ratings, and notes.</p>
        </div>
        {editingGame && (
          <button className="ghost" onClick={onCancelEdit}>Cancel</button>
        )}
      </div>
      <form className="grid" style={{ gap: 18 }} onSubmit={handleSubmit}>
        <div className="form-grid">
          <label className="grid" style={{ gap: 6 }}>
            <span>Title</span>
            <input
              required
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="e.g., Hades II"
            />
          </label>
          <label className="grid" style={{ gap: 6 }}>
            <span>Platform</span>
            <input
              required
              value={form.platform}
              onChange={(e) => handleChange('platform', e.target.value)}
              placeholder="PC, Switch, PS5"
            />
          </label>
          <label className="grid" style={{ gap: 6 }}>
            <span>Genres (comma separated)</span>
            <input
              value={form.genresText}
              onChange={(e) => handleChange('genresText', e.target.value)}
              placeholder="Action, Rogue-lite, RPG"
            />
          </label>
          <label className="grid" style={{ gap: 6 }}>
            <span>Status</span>
            <select
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value as GameStatus)}
            >
              <option value="Played">Played</option>
              <option value="Currently Playing">Currently Playing</option>
              <option value="Want to Play">Want to Play</option>
            </select>
          </label>
          <label className="grid" style={{ gap: 6 }}>
            <span>Rating (0-10)</span>
            <input
              type="number"
              min={0}
              max={10}
              step={0.5}
              value={form.rating}
              onChange={(e) => handleChange('rating', Number(e.target.value))}
            />
          </label>
          <label className="grid" style={{ gap: 6 }}>
            <span>Progress (%)</span>
            <input
              type="number"
              min={0}
              max={100}
              value={form.progress}
              onChange={(e) => handleChange('progress', Number(e.target.value))}
            />
          </label>
          <label className="grid" style={{ gap: 6 }}>
            <span>Play Hours</span>
            <input
              type="number"
              min={0}
              step={1}
              value={form.hours}
              onChange={(e) => handleChange('hours', Number(e.target.value))}
            />
          </label>
          <label className="grid" style={{ gap: 6 }}>
            <span>Notes</span>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              placeholder="Memorable boss fights, backlog reasons, co-op plans..."
            />
          </label>
        </div>
        <div className="flex-between">
          <div className="small">Genres and status drive charts; ratings fuel the neon highlights.</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {editingGame && (
              <button type="button" className="secondary" onClick={onCancelEdit}>
                Reset
              </button>
            )}
            <button className="primary" type="submit">
              {editingGame ? 'Save Changes' : 'Add Game'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export function mapFormToGame(data: GameFormData, id: string, base?: Game): Game {
  return {
    id,
    title: data.title.trim(),
    platform: data.platform.trim(),
    genres: parseGenres(data.genresText),
    status: data.status,
    rating: Number(data.rating) || 0,
    progress: Math.min(100, Math.max(0, Number(data.progress) || 0)),
    notes: data.notes.trim(),
    hours: Math.max(0, Number(data.hours) || 0),
    addedAt: base?.addedAt ?? new Date().toISOString(),
    lastPlayed: base?.lastPlayed ?? new Date().toISOString()
  };
}
