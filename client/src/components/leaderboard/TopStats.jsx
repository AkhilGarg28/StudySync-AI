import React from 'react';
import { motion } from 'framer-motion';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { Trophy, Medal, Award } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * TopStats component - Podium visualization for top 3 users
 * 
 * @param {Object} props
 * @param {Array} props.topUsers - Array of top 3 users
 * @param {string} props.topUsers[].id - User ID
 * @param {string} props.topUsers[].name - User name
 * @param {string} props.topUsers[].avatar - User avatar URL
 * @param {number} props.topUsers[].points - User points
 * @param {number} props.topUsers[].rank - User rank (1, 2, or 3)
 */
const TopStats = ({ topUsers = [] }) => {
  // Ensure we have exactly 3 users, reorder for podium (2nd, 1st, 3rd)
  const orderedUsers = [
    topUsers[1], // 2nd place (left)
    topUsers[0], // 1st place (center)
    topUsers[2], // 3rd place (right)
  ].filter(Boolean);

  // Get rank styling
  const getRankStyling = (rank) => {
    switch (rank) {
      case 1:
        return {
          bg: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
          border: 'border-yellow-500',
          text: 'text-yellow-600',
          icon: Trophy,
          height: 'h-32',
          badge: 'Gold',
        };
      case 2:
        return {
          bg: 'bg-gradient-to-br from-gray-300 to-gray-500',
          border: 'border-gray-400',
          text: 'text-gray-600',
          icon: Medal,
          height: 'h-24',
          badge: 'Silver',
        };
      case 3:
        return {
          bg: 'bg-gradient-to-br from-orange-400 to-orange-600',
          border: 'border-orange-500',
          text: 'text-orange-600',
          icon: Award,
          height: 'h-20',
          badge: 'Bronze',
        };
      default:
        return {
          bg: 'bg-gray-200',
          border: 'border-gray-300',
          text: 'text-gray-600',
          icon: Trophy,
          height: 'h-16',
          badge: 'Rank',
        };
    }
  };

  if (orderedUsers.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <p className="text-sm">No leaderboard data available</p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Podium */}
      <div className="flex items-end justify-center gap-4 mb-8">
        {orderedUsers.map((user, index) => {
          if (!user) return null;
          
          const styling = getRankStyling(user.rank);
          const Icon = styling.icon;
          const isFirst = user.rank === 1;

          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, type: 'spring', stiffness: 200 }}
              className={cn(
                'flex flex-col items-center',
                isFirst ? 'w-40' : 'w-32'
              )}
            >
              {/* User info */}
              <div className="mb-4 text-center">
                {/* Avatar with rank badge */}
                <div className="relative inline-block mb-3">
                  <Avatar
                    src={user.avatar}
                    alt={user.name}
                    size={isFirst ? '2xl' : 'xl'}
                    className={cn(
                      'ring-4',
                      user.rank === 1 && 'ring-yellow-400',
                      user.rank === 2 && 'ring-gray-400',
                      user.rank === 3 && 'ring-orange-400'
                    )}
                  />
                  {/* Rank badge */}
                  <div
                    className={cn(
                      'absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center',
                      'border-2 border-white dark:border-gray-900',
                      styling.bg,
                      'shadow-lg'
                    )}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Name */}
                <div className={cn(
                  'font-semibold text-gray-900 dark:text-white mb-1',
                  isFirst ? 'text-lg' : 'text-base'
                )}>
                  {user.name}
                </div>

                {/* Points */}
                <div className={cn(
                  'font-bold',
                  styling.text,
                  isFirst ? 'text-2xl' : 'text-xl'
                )}>
                  {user.points?.toLocaleString() || 0}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  points
                </div>
              </div>

              {/* Podium block */}
              <div
                className={cn(
                  'w-full rounded-t-xl',
                  'border-2',
                  styling.bg,
                  styling.border,
                  styling.height,
                  'flex items-center justify-center',
                  'shadow-lg',
                  'transition-all duration-300 hover:shadow-xl'
                )}
              >
                <div className="text-center">
                  <div className="text-white font-bold text-3xl mb-1">
                    #{user.rank}
                  </div>
                  <Badge
                    variant="default"
                    size="sm"
                    className="bg-white/90 text-gray-900"
                  >
                    {styling.badge}
                  </Badge>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Base platform */}
      <div className="h-2 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded-full" />
    </div>
  );
};

export default TopStats;
