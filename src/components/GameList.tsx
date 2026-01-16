import type { Game } from '../types';

function StatusPill({ status }: { status: Game['status'] }) {
  const colors: Record<Game['status'], string> = {
    Played: 'rgba(124,255,178,0.16)',
    'Currently Playing': 'rgba(93,244,255,0.16)',
    'Want to Play': 'rgba(202,160,255,0.16)'
  };
  const borders: Record<Game['status'], string> = {
    Played: 'rgba(124,255,178,0.5)',
    'Currently Playing': 'rgba(93,244,255,0.6)',
    'Want to Play': 'rgba(202,160,255,0.5)'
  };

  return (
    <span
      className="badge"
      style={{
        background: colors[status],
        color: '#e8f1ff',
        border: `1px solid ${borders[status]}`,
        textTransform: 'uppercase',
        letterSpacing: 0.6,
        fontSize: 11
      }}
    >
      {status}
    </span>
  );
}

type Props = {
  games: Game[];
  onEdit: (game: Game) => void;
  onDelete: (id: string) => void;
};

export function GameList({ games, onEdit, onDelete }: Props) {
  return (
    <div className="card">
      <div className="table-wrapper" style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Game</th>
              <th>Platform</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Rating</th>
              <th>Hours</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {games.map((game) => (
              <tr key={game.id}>
                <td>
                  <div style={{ display: 'grid', gap: 6 }}>
                    <div style={{ fontWeight: 700 }}>{game.title}</div>
                    <div className="chip-row">
                      {game.genres.length === 0 && <span className="small">No genres tagged</span>}
                      {game.genres.map((g) => (
                        <span className="tag" key={g}>{g}</span>
                      ))}
                    </div>
                    {game.notes && <div className="small">{game.notes}</div>}
                  </div>
                </td>
                <td>{game.platform}</td>
                <td>
                  <StatusPill status={game.status} />
                </td>
                <td style={{ minWidth: 150 }}>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${game.progress}%` }} />
                  </div>
                  <div className="small" style={{ marginTop: 4 }}>{game.progress}%</div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <strong>{game.rating.toFixed(1)}</strong>
                    <span className="small">/10</span>
                  </div>
                </td>
                <td>{game.hours}h</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="ghost" onClick={() => onEdit(game)}>Edit</button>
                    <button className="danger" onClick={() => onDelete(game.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {games.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: 24 }}>
                  No games match this filter yet. Add one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
