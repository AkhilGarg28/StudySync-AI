import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * LeaderboardFilters component for time period selection
 * 
 * @param {Object} props
 * @param {string} props.selected - Currently selected period
 * @param {Function} props.onChange - Callback when period changes
 * @param {Array} props.periods - Available time periods
 */
const LeaderboardFilters = ({
  selected = 'week',
  onChange,
  periods = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'allTime', label: 'All Time' },
  ],
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {periods.map((period) => {
        const isSelected = selected === period.id;

        return (
          <button
            key={period.id}
            onClick={() => onChange?.(period.id)}
            className={cn(
              'relative px-4 py-2 rounded-lg font-medium text-sm transition-all',
              'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
              isSelected
                ? 'text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            )}
          >
            {/* Background animation */}
            {isSelected && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-brand-600 rounded-lg"
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}

            {/* Label */}
            <span className="relative z-10">{period.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LeaderboardFilters;
