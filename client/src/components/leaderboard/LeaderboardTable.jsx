import React from 'react';
import { motion } from 'framer-motion';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { TrendingUp, TrendingDown, Minus, Trophy, Zap, Clock, Target } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Enhanced LeaderboardTable component
 * 
 * @param {Object} props
 * @param {Array} props.entries - Leaderboard entries
 * @param {string} props.entries[].id - User ID
 * @param {number} props.entries[].rank - Current rank
 * @param {number} props.entries[].previousRank - Previous rank
 * @param {Object} props.entries[].user - User info
 * @param {string} props.entries[].user.name - User name
 * @param {string} props.entries[].user.avatar - User avatar URL
 * @param {Object} props.entries[].stats - User statistics
 * @param {number} props.entries[].stats.points - Total points
 * @param {number} props.entries[].stats.streak - Study streak
 * @param {number} props.entries[].stats.quizzesTaken - Quizzes taken
 * @param {number} props.entries[].stats.studyHours - Study hours
 * @param {string} props.currentUserId - Current user's ID for highlighting
 */
const LeaderboardTable = ({ entries = [], currentUserId }) => {
  // Get rank badge variant
  const getRankBadgeVariant = (rank) => {
    if (rank === 1) return 'warning'; // Gold
    if (rank === 2) return 'default'; // Silver
    if (rank === 3) return 'error'; // Bronze
    return 'default';
  };

  // Get rank change indicator
  const getRankChange = (current, previous) => {
    if (!previous || current === previous) {
      return { icon: Minus, color: 'text-gray-400', text: '-' };
    }
    if (current < previous) {
      const change = previous - current;
      return {
        icon: TrendingUp,
        color: 'text-green-600',
        text: `+${change}`,
      };
    }
    const change = current - previous;
    return {
      icon: TrendingDown,
      color: 'text-red-600',
      text: `-${change}`,
    };
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <p className="text-sm">No leaderboard entries</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Table header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
        <div className="col-span-1">Rank</div>
        <div className="col-span-4">User</div>
        <div className="col-span-2 text-center">Points</div>
        <div className="col-span-2 text-center hidden md:block">Streak</div>
        <div className="col-span-2 text-center hidden lg:block">Quizzes</div>
        <div className="col-span-1 text-center">Change</div>
      </div>

      {/* Table body */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {entries.map((entry, index) => {
          const { id, rank, previousRank, user, stats } = entry;
          const isCurrentUser = id === currentUserId;
          const rankChange = getRankChange(rank, previousRank);
          const RankChangeIcon = rankChange.icon;

          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                'grid grid-cols-12 gap-4 px-6 py-4 items-center',
                'hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors',
                isCurrentUser && 'bg-brand-50 dark:bg-brand-900/20 border-l-4 border-brand-600'
              )}
            >
              {/* Rank */}
              <div className="col-span-1">
                {rank <= 3 ? (
                  <Badge variant={getRankBadgeVariant(rank)} size="md">
                    #{rank}
                  </Badge>
                ) : (
                  <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                    #{rank}
                  </span>
                )}
              </div>

              {/* User */}
              <div className="col-span-4 flex items-center gap-3">
                <Avatar
                  src={user.avatar}
                  alt={user.name}
                  size="md"
                  status={isCurrentUser ? 'online' : undefined}
                />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-gray-900 dark:text-white truncate">
                    {user.name}
                    {isCurrentUser && (
                      <span className="ml-2 text-xs text-brand-600 dark:text-brand-400">
                        (You)
                      </span>
                    )}
                  </div>
                  {rank <= 3 && (
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Trophy className="w-3 h-3" />
                      <span>Top {rank}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Points */}
              <div className="col-span-2 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Target className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {stats.points?.toLocaleString() || 0}
                  </span>
                </div>
              </div>

              {/* Streak (hidden on mobile) */}
              <div className="col-span-2 text-center hidden md:block">
                {stats.streak > 0 ? (
                  <div className="flex items-center justify-center gap-1">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      {stats.streak} days
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-400 dark:text-gray-600">-</span>
                )}
              </div>

              {/* Quizzes (hidden on mobile and tablet) */}
              <div className="col-span-2 text-center hidden lg:block">
                <div className="flex items-center justify-center gap-1">
                  <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {stats.quizzesTaken || 0}
                  </span>
                </div>
              </div>

              {/* Rank change */}
              <div className="col-span-1 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.05 + 0.2, type: 'spring' }}
                  className="flex items-center justify-center"
                >
                  <RankChangeIcon className={cn('w-4 h-4', rankChange.color)} />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default LeaderboardTable;
