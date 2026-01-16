/**
 * Dashboard Component
 * 
 * Displays comprehensive gaming statistics and insights.
 * Shows charts for genre distribution, playtime trends, and key metrics.
 * 
 * Features:
 * - Summary stat cards (total games, played, want-to-play, average rating)
 * - Genre distribution pie/donut chart
 * - Platform distribution bar chart
 * - Top played games list
 * 
 * Design Notes:
 * - Uses Recharts for data visualization
 * - Neon color palette for chart elements
 * - Dark theme with glowing accents
 * - Responsive grid layout
 */

import React, { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { 
  Gamepad2, 
  PlayCircle, 
  Clock, 
  Star, 
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import { Game, DashboardStats } from '../types';

interface DashboardProps {
  games: Game[];
}

/**
 * Neon color palette for charts
 * These colors are chosen for high visibility on dark backgrounds
 */
const NEON_COLORS = [
  '#00ffff', // Cyan
  '#ff00ff', // Magenta
  '#00ff00', // Green
  '#ffff00', // Yellow
  '#ff6b6b', // Coral Red
  '#4ecdc4', // Teal
  '#a855f7', // Purple
  '#f97316', // Orange
  '#3b82f6', // Blue
  '#ec4899', // Pink
];

/**
 * Dashboard Component
 * Main analytics and statistics view
 */
export const Dashboard: React.FC<DashboardProps> = ({ games }) => {
  /**
   * Calculate dashboard statistics from game data
   */
  const stats: DashboardStats = useMemo(() => {
    // Count by play status
    const playedCount = games.filter(g => g.playStatus === 'Played').length;
    const wantToPlayCount = games.filter(g => g.playStatus === 'Want to Play').length;
    const currentlyPlayingCount = games.filter(g => g.playStatus === 'Currently Playing').length;

    // Calculate average rating (only for games with ratings > 0)
    const ratedGames = games.filter(g => g.rating > 0);
    const averageRating = ratedGames.length > 0
      ? ratedGames.reduce((sum, g) => sum + g.rating, 0) / ratedGames.length
      : 0;

    // Total hours played
    const totalHoursPlayed = games.reduce((sum, g) => sum + g.hoursPlayed, 0);

    // Genre distribution
    const genreCounts: Record<string, number> = {};
    games.forEach(game => {
      game.genres.forEach(genre => {
        genreCounts[genre] = (genreCounts[genre] || 0) + 1;
      });
    });
    const genreDistribution = Object.entries(genreCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // Platform distribution
    const platformCounts: Record<string, number> = {};
    games.forEach(game => {
      platformCounts[game.platform] = (platformCounts[game.platform] || 0) + 1;
    });
    const platformDistribution = Object.entries(platformCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // Monthly playtime (mock data based on actual games)
    const monthlyPlaytime = [
      { month: 'Jan', hours: Math.floor(totalHoursPlayed * 0.08) },
      { month: 'Feb', hours: Math.floor(totalHoursPlayed * 0.09) },
      { month: 'Mar', hours: Math.floor(totalHoursPlayed * 0.11) },
      { month: 'Apr', hours: Math.floor(totalHoursPlayed * 0.07) },
      { month: 'May', hours: Math.floor(totalHoursPlayed * 0.12) },
      { month: 'Jun', hours: Math.floor(totalHoursPlayed * 0.08) },
      { month: 'Jul', hours: Math.floor(totalHoursPlayed * 0.06) },
      { month: 'Aug', hours: Math.floor(totalHoursPlayed * 0.10) },
      { month: 'Sep', hours: Math.floor(totalHoursPlayed * 0.09) },
      { month: 'Oct', hours: Math.floor(totalHoursPlayed * 0.08) },
      { month: 'Nov', hours: Math.floor(totalHoursPlayed * 0.07) },
      { month: 'Dec', hours: Math.floor(totalHoursPlayed * 0.05) },
    ];

    return {
      totalGames: games.length,
      playedCount,
      wantToPlayCount,
      currentlyPlayingCount,
      averageRating,
      totalHoursPlayed,
      genreDistribution,
      platformDistribution,
      monthlyPlaytime,
    };
  }, [games]);

  /**
   * Get top played games by hours
   */
  const topPlayedGames = useMemo(() => {
    return [...games]
      .filter(g => g.hoursPlayed > 0)
      .sort((a, b) => b.hoursPlayed - a.hoursPlayed)
      .slice(0, 5);
  }, [games]);

  /**
   * Get highest rated games
   */
  const topRatedGames = useMemo(() => {
    return [...games]
      .filter(g => g.rating > 0)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);
  }, [games]);

  /**
   * Custom tooltip for charts
   */
  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label || payload[0].name}</p>
          <p className="tooltip-value">{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dashboard-container">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h2 className="dashboard-title">
          <BarChart3 size={28} />
          Play Summary Dashboard
        </h2>
        <p className="dashboard-subtitle">
          Your gaming statistics and insights at a glance
        </p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {/* Total Games */}
        <div className="stat-card">
          <div className="stat-icon cyan">
            <Gamepad2 size={32} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.totalGames}</span>
            <span className="stat-label">Total Games</span>
          </div>
        </div>

        {/* Games Played */}
        <div className="stat-card">
          <div className="stat-icon green">
            <PlayCircle size={32} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.playedCount}</span>
            <span className="stat-label">Games Played</span>
          </div>
        </div>

        {/* Currently Playing */}
        <div className="stat-card">
          <div className="stat-icon magenta">
            <TrendingUp size={32} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.currentlyPlayingCount}</span>
            <span className="stat-label">Currently Playing</span>
          </div>
        </div>

        {/* Want to Play */}
        <div className="stat-card">
          <div className="stat-icon yellow">
            <Gamepad2 size={32} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.wantToPlayCount}</span>
            <span className="stat-label">Want to Play</span>
          </div>
        </div>

        {/* Average Rating */}
        <div className="stat-card">
          <div className="stat-icon gold">
            <Star size={32} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.averageRating.toFixed(1)}</span>
            <span className="stat-label">Average Rating</span>
          </div>
        </div>

        {/* Total Hours */}
        <div className="stat-card">
          <div className="stat-icon purple">
            <Clock size={32} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.totalHoursPlayed}</span>
            <span className="stat-label">Hours Played</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Genre Distribution - Pie Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Genre Distribution</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.genreDistribution.slice(0, 8)}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => 
                    `${name} (${(percent * 100).toFixed(0)}%)`
                  }
                  labelLine={{ stroke: '#666' }}
                >
                  {stats.genreDistribution.slice(0, 8).map((_, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={NEON_COLORS[index % NEON_COLORS.length]}
                      stroke="transparent"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Distribution - Bar Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Games by Platform</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={stats.platformDistribution}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis type="number" stroke="#888" />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="#888"
                  width={75}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="value" 
                  fill="#00ffff"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Playtime - Bar Chart */}
        <div className="chart-card wide">
          <h3 className="chart-title">Monthly Playtime Distribution</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={stats.monthlyPlaytime}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar 
                  dataKey="hours" 
                  fill="#ff00ff" 
                  name="Hours Played"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Games Lists */}
      <div className="lists-grid">
        {/* Top Played Games */}
        <div className="list-card">
          <h3 className="list-title">
            <Clock size={20} />
            Most Played Games
          </h3>
          <ul className="top-games-list">
            {topPlayedGames.map((game, index) => (
              <li key={game.id} className="top-game-item">
                <span className="rank">{index + 1}</span>
                <div className="game-info">
                  <span className="game-name">{game.title}</span>
                  <span className="game-platform">{game.platform}</span>
                </div>
                <span className="game-hours">{game.hoursPlayed}h</span>
              </li>
            ))}
            {topPlayedGames.length === 0 && (
              <li className="empty-list">No games with playtime recorded</li>
            )}
          </ul>
        </div>

        {/* Top Rated Games */}
        <div className="list-card">
          <h3 className="list-title">
            <Star size={20} />
            Highest Rated Games
          </h3>
          <ul className="top-games-list">
            {topRatedGames.map((game, index) => (
              <li key={game.id} className="top-game-item">
                <span className="rank">{index + 1}</span>
                <div className="game-info">
                  <span className="game-name">{game.title}</span>
                  <span className="game-platform">{game.platform}</span>
                </div>
                <div className="game-rating">
                  <Star size={14} fill="currentColor" />
                  <span>{game.rating.toFixed(1)}</span>
                </div>
              </li>
            ))}
            {topRatedGames.length === 0 && (
              <li className="empty-list">No rated games</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};
