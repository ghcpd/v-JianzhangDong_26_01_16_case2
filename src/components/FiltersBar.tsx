import type { GameStatus } from '../types';

type Filters = {
  search: string;
  status: 'all' | GameStatus;
  sort: 'recent' | 'rating' | 'progress' | 'title';
};

type Props = {
  filters: Filters;
  onChange: (next: Filters) => void;
};

export function FiltersBar({ filters, onChange }: Props) {
  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="card" style={{ display: 'grid', gap: 12 }}>
      <div className="flex-between">
        <div>
          <p className="badge">Library</p>
          <h2 className="section-title" style={{ marginTop: 8 }}>Game List</h2>
          <p className="small">Search, slice by status, or sort by what matters today.</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <label className="small" style={{ display: 'grid', gap: 6 }}>
            Status
            <select value={filters.status} onChange={(e) => update('status', e.target.value as Filters['status'])}>
              <option value="all">All</option>
              <option value="Played">Played</option>
              <option value="Currently Playing">Currently Playing</option>
              <option value="Want to Play">Want to Play</option>
            </select>
          </label>
          <label className="small" style={{ display: 'grid', gap: 6 }}>
            Sort
            <select value={filters.sort} onChange={(e) => update('sort', e.target.value as Filters['sort'])}>
              <option value="recent">Newest Added</option>
              <option value="rating">Rating (high first)</option>
              <option value="progress">Progress (high first)</option>
              <option value="title">Title (A→Z)</option>
            </select>
          </label>
        </div>
      </div>
      <input
        placeholder="Search by title, platform, or genre"
        value={filters.search}
        onChange={(e) => update('search', e.target.value)}
      />
    </div>
  );
}
