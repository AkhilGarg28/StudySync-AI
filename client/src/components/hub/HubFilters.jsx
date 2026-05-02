import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';
import { tapScale } from '../../utils/animations';

/**
 * Enhanced HubFilters Component
 * 
 * Displays filter chips with active states, count badges, and clear all functionality.
 * 
 * Validates: Requirements 5.3, 5.8
 */
const HubFilters = ({ 
  subjects = [], 
  value, 
  onChange,
  counts = {},
  showClearAll = true,
  className 
}) => {
  const hasActiveFilter = value && value !== 'All';

  const handleClearAll = () => {
    onChange?.('All');
  };

  return (
    <div className={cn('space-y-3', className)}>
      {/* Filter chips */}
      <motion.div 
        className="flex flex-wrap gap-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {subjects.map((subject, index) => {
          const isActive = value === subject;
          const count = counts[subject];

          return (
            <motion.button
              key={subject}
              onClick={() => onChange?.(subject)}
              className={cn(
                'inline-flex items-center gap-2',
                'px-4 py-2 rounded-full',
                'text-sm font-medium',
                'border transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
                'dark:focus:ring-offset-gray-900',
                isActive
                  ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-brand-400 dark:hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20'
              )}
              whileTap={tapScale}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: index * 0.05,
                type: 'spring',
                stiffness: 400,
                damping: 25
              }}
              aria-pressed={isActive}
              aria-label={`Filter by ${subject}${count !== undefined ? `, ${count} items` : ''}`}
            >
              <span>{subject}</span>
              
              {/* Count badge */}
              {count !== undefined && (
                <span
                  className={cn(
                    'inline-flex items-center justify-center',
                    'min-w-[20px] h-5 px-1.5 rounded-full',
                    'text-xs font-semibold',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  )}
                  aria-hidden="true"
                >
                  {count}
                </span>
              )}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Clear all button */}
      <AnimatePresence>
        {showClearAll && hasActiveFilter && (
          <motion.button
            onClick={handleClearAll}
            className={cn(
              'inline-flex items-center gap-2',
              'px-3 py-1.5 rounded-lg',
              'text-sm font-medium',
              'text-gray-600 dark:text-gray-400',
              'hover:text-gray-900 dark:hover:text-white',
              'hover:bg-gray-100 dark:hover:bg-gray-800',
              'transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
              'dark:focus:ring-offset-gray-900'
            )}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            aria-label="Clear all filters"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Clear filters</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

HubFilters.displayName = 'HubFilters';

export default HubFilters;
