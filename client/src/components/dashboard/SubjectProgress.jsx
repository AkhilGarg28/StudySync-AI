import React from 'react';
import { motion } from 'framer-motion';
import Progress from '../ui/Progress';
import { cn } from '../../utils/cn';

/**
 * SubjectProgress Component
 * Displays subject progress with visual progress bars, color coding, and hover effects
 * 
 * @param {Object} props
 * @param {Array} props.items - Array of subject items with name and value
 * @param {string} props.className - Additional CSS classes
 */
const SubjectProgress = ({ items = [], className }) => {
  /**
   * Determine progress variant based on percentage
   * - 0-40%: error (red)
   * - 41-70%: warning (yellow)
   * - 71-100%: success (green)
   */
  const getProgressVariant = (value) => {
    if (value <= 40) return 'error';
    if (value <= 70) return 'warning';
    return 'success';
  };

  return (
    <div className={cn('space-y-4', className)}>
      {items.map((item, idx) => {
        const variant = getProgressVariant(item.value);
        
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group"
          >
            {/* Subject name and percentage */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {item.name}
              </span>
              <span className={cn(
                'text-sm font-semibold transition-colors',
                variant === 'success' && 'text-green-600 dark:text-green-500',
                variant === 'warning' && 'text-yellow-600 dark:text-yellow-500',
                variant === 'error' && 'text-red-600 dark:text-red-500'
              )}>
                {item.value}%
              </span>
            </div>

            {/* Progress bar with hover effect */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Progress
                type="linear"
                value={item.value}
                variant={variant}
                size="md"
                animated={true}
                label={`${item.name} progress`}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};

SubjectProgress.displayName = 'SubjectProgress';

export default SubjectProgress;
