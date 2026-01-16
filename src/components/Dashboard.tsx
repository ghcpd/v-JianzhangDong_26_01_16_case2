type DashboardStats = {
  total: number;
  played: number;
  backlog: number;
  playing: number;
  avgRating: number;
  avgProgress: number;
};

type Distribution = { label: string; value: number; display: string };

type Props = {
  stats: DashboardStats;
  genreDistribution: Distribution[];
  playtime: Distribution[];
};

export function Dashboard({ stats, genreDistribution, playtime }: Props) {
  return (
    <div className="card">
      <p className="badge">Insights</p>
      <h2 className="section-title" style={{ marginTop: 8 }}>Play Summary Dashboard</h2>
      <p className="small" style={{ marginBottom: 16 }}>
        Totals, backlog health, and light-weight charts for genre spread and playtime trends.
      </p>

      <div className="stat-grid" style={{ marginBottom: 18 }}>
        <Stat label="Total Games" value={stats.total} accent="var(--neon-cyan)" />
        <Stat label="Played" value={stats.played} accent="var(--neon-green)" />
        <Stat label="Backlog" value={stats.backlog} accent="var(--neon-purple)" />
        <Stat label="Currently Playing" value={stats.playing} accent="var(--warning)" />
        <Stat label="Avg Rating" value={stats.avgRating.toFixed(1)} accent="var(--neon-cyan)" />
        <Stat label="Avg Progress" value={`${stats.avgProgress.toFixed(0)}%`} accent="var(--neon-green)" />
      </div>

      <div className="chart-row">
        <div className="chart-block">
          <h3 className="section-title" style={{ margin: 0 }}>Playtime Trends (hrs)</h3>
          <p className="small" style={{ marginBottom: 12 }}>Highest-hour games surface here.</p>
          {playtime.length === 0 && <div className="small">No playtime logged yet.</div>}
          {playtime.map((item) => (
            <div className="chart-bar" key={item.label}>
              <div className="chart-bar-label">{item.label}</div>
              <div className="chart-bar-track">
                <div
                  className="chart-bar-fill"
                  style={{ width: `${Math.min(100, item.value)}%`, boxShadow: 'var(--glow)' }}
                />
              </div>
              <div className="small" style={{ width: 40, textAlign: 'right' }}>{item.display}h</div>
            </div>
          ))}
        </div>
        <div className="chart-block">
          <h3 className="section-title" style={{ margin: 0 }}>Genre Distribution</h3>
          <p className="small" style={{ marginBottom: 12 }}>Counts of tagged genres shape this view.</p>
          {genreDistribution.length === 0 && <div className="small">Tag genres to populate this chart.</div>}
          {genreDistribution.map((item) => (
            <div className="chart-bar" key={item.label}>
              <div className="chart-bar-label">{item.label}</div>
              <div className="chart-bar-track">
                <div
                  className="chart-bar-fill"
                  style={{
                    width: `${Math.min(100, item.value)}%`,
                    background: 'linear-gradient(90deg, var(--neon-purple), var(--neon-cyan))'
                  }}
                />
              </div>
              <div className="small" style={{ width: 40, textAlign: 'right' }}>{item.display}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string | number; accent: string }) {
  return (
    <div className="stat-card">
      <div className="small" style={{ color: 'var(--muted)', marginBottom: 6 }}>{label}</div>
      <div className="stat-value" style={{ color: accent }}>{value}</div>
    </div>
  );
}
