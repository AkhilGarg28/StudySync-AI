import React from 'react';
import { motion } from 'framer-motion';
import Tooltip from '../ui/Tooltip';
import { Trophy, Award, Star, Zap, Target, Medal } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * AchievementBadges component for displaying user achievements
 * 
 * @param {Object} props
 * @param {Array} props.badges - Array of achievement badges
 * @param {string} props.badges[].id - Badge ID
 * @param {string} props.badges[].name - Badge name
 * @param {string} props.badges[].description - Badge description
 * @param {string} props.badges[].icon - Badge icon type
 * @param {string} props.badges[].color - Badge color
 * @param {Date|string} props.badges[].unlockedAt - When badge was unlocked
 * @param {boolean} props.badges[].locked - Whether badge is locked
 */
const AchievementBadges = ({ badges = [] }) => {
  // Icon mapping
  const iconMap = {
    trophy: Trophy,
    award: Award,
    star: Star,
    zap: Zap,
    target: Target,
    medal: Medal,
  };

  // Color mapping
  const colorMap = {
    gold: 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white',
    silver: 'bg-gradient-to-br from-gray-300 to-gray-500 text-white',
    bronze: 'bg-gradient-to-br from-orange-400 to-orange-600 text-white',
    blue: 'bg-gradient-to-br from-blue-400 to-blue-600 text-white',
    green: 'bg-gradient-to-br from-green-400 to-green-600 text-white',
    purple: 'bg-gradient-to-br from-purple-400 to-purple-600 text-white',
    red: 'bg-gradient-to-br from-red-400 to-red-600 text-white',
  };

  // Simple relative time formatter
  const formatUnlockDate = (date) => {
    if (!date) return '';
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      const now = new Date();
      const diffMs = now - dateObj;
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) return 'Unlocked today';
      if (diffDays === 1) return 'Unlocked yesterday';
      if (diffDays < 7) return `Unlocked ${diffDays} days ago`;
      if (diffDays < 30) return `Unlocked ${Math.floor(diffDays / 7)} weeks ago`;
      if (diffDays < 365) return `Unlocked ${Math.floor(diffDays / 30)} months ago`;
      return `Unlocked ${Math.floor(diffDays / 365)} years ago`;
    } catch (error) {
      return '';
    }
  };

  if (badges.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <p className="text-sm">No achievements yet</p>
        <p className="text-xs mt-1">Keep studying to unlock badges!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {badges.map((badge, index) => {
        const Icon = iconMap[badge.icon] || Trophy;
        const colorClass = colorMap[badge.color] || colorMap.blue;
        const isLocked = badge.locked;

        // Tooltip content
        const tooltipContent = (
          <div className="text-center">
            <div className="font-semibold mb-1">{badge.name}</div>
            <div className="text-xs opacity-90 mb-1">{badge.description}</div>
            {!isLocked && badge.unlockedAt && (
              <div className="text-xs opacity-75 mt-2">
                {formatUnlockDate(badge.unlockedAt)}
              </div>
            )}
            {isLocked && (
              <div className="text-xs opacity-75 mt-2">
                🔒 Locked
              </div>
            )}
          </div>
        );

        return (
          <Tooltip key={badge.id} content={tooltipContent} placement="top">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: index * 0.05,
                type: 'spring',
                stiffness: 200,
                damping: 15,
              }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="cursor-pointer"
            >
              <div
                className={cn(
                  'aspect-square rounded-xl flex items-center justify-center',
                  'shadow-lg hover:shadow-xl transition-shadow',
                  isLocked
                    ? 'bg-gray-200 dark:bg-gray-700 opacity-50 grayscale'
                    : colorClass
                )}
              >
                <Icon className={cn(
                  'w-8 h-8',
                  isLocked && 'text-gray-500 dark:text-gray-400'
                )} />
              </div>
              
              {/* Badge name */}
              <div className="mt-2 text-center">
                <div className={cn(
                  'text-xs font-medium truncate',
                  isLocked
                    ? 'text-gray-500 dark:text-gray-400'
                    : 'text-gray-900 dark:text-white'
                )}>
                  {badge.name}
                </div>
              </div>
            </motion.div>
          </Tooltip>
        );
      })}
    </div>
  );
};

export default AchievementBadges;
