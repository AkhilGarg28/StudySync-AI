import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import TopStats from '../components/leaderboard/TopStats';
import LeaderboardTable from '../components/leaderboard/LeaderboardTable';
import LeaderboardFilters from '../components/leaderboard/LeaderboardFilters';
import AchievementBadges from '../components/leaderboard/AchievementBadges';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import { Trophy, TrendingUp, Target, Zap } from 'lucide-react';
import { pageVariants, pageTransition } from '../utils/animations';
import toast from 'react-hot-toast';

/**
 * Leaderboard page - View rankings and achievements
 */
const Leaderboard = () => {
  const [period, setPeriod] = useState('week');
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);

  // Mock user stats (in real app, fetch from API)
  const userStats = {
    rank: 15,
    points: 2450,
    percentile: 85,
    streak: 7,
  };

  // Mock achievements (in real app, fetch from API)
  const achievements = [
    {
      id: '1',
      name: 'First Steps',
      description: 'Complete your first quiz',
      icon: 'star',
      color: 'blue',
      unlockedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      locked: false,
    },
    {
      id: '2',
      name: 'Week Warrior',
      description: '7 day study streak',
      icon: 'zap',
      color: 'gold',
      unlockedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      locked: false,
    },
    {
      id: '3',
      name: 'Quiz Master',
      description: 'Score 100% on 5 quizzes',
      icon: 'trophy',
      color: 'purple',
      unlockedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      locked: false,
    },
    {
      id: '4',
      name: 'Top 10',
      description: 'Reach top 10 on leaderboard',
      icon: 'medal',
      color: 'silver',
      locked: true,
    },
    {
      id: '5',
      name: 'Century Club',
      description: 'Study for 100 hours',
      icon: 'target',
      color: 'green',
      locked: true,
    },
    {
      id: '6',
      name: 'Perfect Month',
      description: '30 day study streak',
      icon: 'award',
      color: 'red',
      locked: true,
    },
  ];

  // Fetch leaderboard data
  useEffect(() => {
    loadLeaderboard();
  }, [period]);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/leaderboard/${period}`);
      const data = response.data.data || [];
      
      // Transform data to match expected format
      const transformedEntries = data.map((item, index) => ({
        id: item._id,
        rank: index + 1,
        previousRank: index + 1 + Math.floor(Math.random() * 3) - 1, // Mock previous rank
        user: {
          name: item.name || 'Anonymous',
          avatar: item.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name || 'User')}&background=random`,
        },
        stats: {
          points: period === 'weekly' ? item.score : item.totalHours * 10,
          streak: Math.floor(Math.random() * 30),
          quizzesTaken: Math.floor(Math.random() * 50),
          studyHours: item.totalHours || 0,
        },
      }));

      setEntries(transformedEntries);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
      toast.error('Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  };

  // Get top 3 users
  const topUsers = entries.slice(0, 3).map((entry) => ({
    id: entry.id,
    name: entry.user.name,
    avatar: entry.user.avatar,
    points: entry.stats.points,
    rank: entry.rank,
  }));

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Leaderboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Compete with others and track your progress
        </p>
      </div>

      {/* User stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="elevated" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
              <Trophy className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Your Rank</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                #{userStats.rank}
              </div>
            </div>
          </div>
        </Card>

        <Card variant="elevated" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Points</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {userStats.points.toLocaleString()}
              </div>
            </div>
          </div>
        </Card>

        <Card variant="elevated" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Percentile</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                Top {userStats.percentile}%
              </div>
            </div>
          </div>
        </Card>

        <Card variant="elevated" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Streak</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {userStats.streak} days
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Time period filters */}
      <Card variant="elevated" padding="md">
        <LeaderboardFilters
          selected={period}
          onChange={setPeriod}
          periods={[
            { id: 'today', label: 'Today' },
            { id: 'week', label: 'This Week' },
            { id: 'month', label: 'This Month' },
            { id: 'all-time', label: 'All Time' },
          ]}
        />
      </Card>

      {/* Top 3 podium */}
      {loading ? (
        <Card variant="elevated" padding="lg">
          <Skeleton variant="rectangular" height={300} />
        </Card>
      ) : (
        <Card variant="elevated" padding="lg">
          <TopStats topUsers={topUsers} />
        </Card>
      )}

      {/* Leaderboard table */}
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} variant="rectangular" height={60} />
          ))}
        </div>
      ) : (
        <LeaderboardTable
          entries={entries.slice(3)} // Skip top 3 as they're shown in podium
          currentUserId={currentUserId}
        />
      )}

      {/* Achievements section */}
      <Card variant="elevated">
        <Card.Header>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-600" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Your Achievements
            </h2>
          </div>
        </Card.Header>
        <Card.Body>
          <AchievementBadges badges={achievements} />
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default Leaderboard;
