import React from 'react';
import { Game } from '../types/Game';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  games: Game[];
}

/**
 * Dashboard Component
 * Displays summary statistics and visual charts for the game collection
 * Features: Total games count, play status breakdown, average rating, genre distribution, playtime trends
 */
const Dashboard: React.FC<DashboardProps> = ({ games }) => {
  // Calculate summary statistics
  const totalGames = games.length;
  const playedGames = games.filter(g => g.playStatus === 'Played').length;
  const wantToPlayGames = games.filter(g => g.playStatus === 'Want to Play').length;
  const currentlyPlayingGames = games.filter(g => g.playStatus === 'Currently Playing').length;
  
  // Calculate average rating (only for rated games)
  const ratedGames = games.filter(g => g.rating > 0);
  const averageRating = ratedGames.length > 0 
    ? (ratedGames.reduce((sum, g) => sum + g.rating, 0) / ratedGames.length).toFixed(1)
    : '0.0';

  // Calculate total hours played
  const totalHoursPlayed = games.reduce((sum, g) => sum + g.hoursPlayed, 0);

  // Data for play status pie chart
  const playStatusData = [
    { name: 'Played', value: playedGames, color: '#00ff88' },
    { name: 'Currently Playing', value: currentlyPlayingGames, color: '#00d4ff' },
    { name: 'Want to Play', value: wantToPlayGames, color: '#ff00ff' }
  ].filter(d => d.value > 0);

  // Data for genre distribution (flatten and count genres)
  const genreMap = new Map<string, number>();
  games.forEach(game => {
    game.genres.forEach(genre => {
      genreMap.set(genre, (genreMap.get(genre) || 0) + 1);
    });
  });
  const genreData = Array.from(genreMap.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8); // Top 8 genres

  // Data for playtime by status
  const playtimeByStatus = [
    { 
      status: 'Played', 
      hours: games.filter(g => g.playStatus === 'Played').reduce((sum, g) => sum + g.hoursPlayed, 0) 
    },
    { 
      status: 'Currently Playing', 
      hours: games.filter(g => g.playStatus === 'Currently Playing').reduce((sum, g) => sum + g.hoursPlayed, 0) 
    },
    { 
      status: 'Want to Play', 
      hours: games.filter(g => g.playStatus === 'Want to Play').reduce((sum, g) => sum + g.hoursPlayed, 0) 
    }
  ].filter(d => d.hours > 0);

  return (
    <div className="dashboard">
      {/* Summary Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🎮</div>
          <div className="stat-content">
            <h3 className="stat-value">{totalGames}</h3>
            <p className="stat-label">Total Games</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3 className="stat-value">{playedGames}</h3>
            <p className="stat-label">Played</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3 className="stat-value">{currentlyPlayingGames}</h3>
            <p className="stat-label">Currently Playing</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3 className="stat-value">{wantToPlayGames}</h3>
            <p className="stat-label">Want to Play</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <h3 className="stat-value">{averageRating}</h3>
            <p className="stat-label">Avg Rating</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div className="stat-content">
            <h3 className="stat-value">{totalHoursPlayed}h</h3>
            <p className="stat-label">Total Hours</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Play Status Distribution */}
        {playStatusData.length > 0 && (
          <div className="chart-card">
            <h3 className="chart-title">Play Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={playStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {playStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Genre Distribution */}
        {genreData.length > 0 && (
          <div className="chart-card">
            <h3 className="chart-title">Top Genres</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={genreData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#aaa" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#aaa" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #00ff88' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" fill="#00d4ff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Playtime by Status */}
        {playtimeByStatus.length > 0 && (
          <div className="chart-card full-width">
            <h3 className="chart-title">Playtime by Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={playtimeByStatus} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis type="number" stroke="#aaa" />
                <YAxis dataKey="status" type="category" stroke="#aaa" width={120} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #00ff88' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="hours" fill="#ff00ff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Empty State */}
      {totalGames === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🎮</div>
          <h2>No Games Yet</h2>
          <p>Start building your collection by adding your first game!</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
