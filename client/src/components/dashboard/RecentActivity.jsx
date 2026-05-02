import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Upload, CheckCircle } from 'lucide-react';
import { timeAgo } from '../../utils/formatDate';
import { cn } from '../../utils/cn';
import { containerVariants, itemVariants } from '../../utils/animations';

/**
 * Enhanced RecentActivity component with timeline visualization, icons, and animations
 * 
 * @param {Object} props
 * @param {Array} props.logs - Array of activity log objects
 * @param {string} props.className - Additional CSS classes
 * 
 * Validates: Requirements 3.4, 20.4
 */
const RecentActivity = ({ logs = [], className = '' }) => {
  /**
   * Get icon based on activity type or subject
   */
  const getActivityIcon = (log) => {
    // Determine icon based on subject or activity type
    if (log.subject?.toLowerCase().includes('math') || log.subject?.toLowerCase().includes('science')) {
      return BookOpen;
    }
    if (log.topic?.toLowerCase().includes('upload') || log.type === 'upload') {
      return Upload;
    }
    if (log.type === 'completed' || log.status === 'completed') {
      return CheckCircle;
    }
    return FileText; // Default icon
  };

  /**
   * Get color based on difficulty or activity type
   */
  const getActivityColor = (log) => {
    if (log.difficulty === 'hard') {
      return 'text-red-500 bg-red-50 dark:bg-red-900/20';
    }
    if (log.difficulty === 'medium') {
      return 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
    }
    if (log.difficulty === 'easy') {
      return 'text-green-500 bg-green-50 dark:bg-green-900/20';
    }
    return 'text-brand-500 bg-brand-50 dark:bg-brand-900/20';
  };

  if (logs.length === 0) {
    return (
      <div className={cn('text-center py-8 text-gray-400 dark:text-gray-500', className)}>
        <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
        <p className="text-sm">No recent activity</p>
      </div>
    );
  }

  return (
    <motion.div
      className={cn('relative', className)}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Timeline line */}
      <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-gray-700" />

      {/* Activity items */}
      <div className="space-y-4">
        {logs.map((log, index) => {
          const Icon = getActivityIcon(log);
          const colorClasses = getActivityColor(log);
          const isLast = index === logs.length - 1;

          return (
            <motion.div
              key={log._id}
              variants={itemVariants}
              className={cn(
                'relative pl-12 group',
                'transition-all duration-200',
                'hover:translate-x-1'
              )}
            >
              {/* Timeline dot with icon */}
              <div
                className={cn(
                  'absolute left-0 top-0',
                  'w-10 h-10 rounded-full',
                  'flex items-center justify-center',
                  'border-2 border-white dark:border-gray-800',
                  'shadow-sm',
                  'transition-all duration-200',
                  'group-hover:scale-110 group-hover:shadow-md',
                  colorClasses
                )}
              >
                <Icon className="w-5 h-5" />
              </div>

              {/* Activity content */}
              <div
                className={cn(
                  'bg-white dark:bg-gray-800',
                  'border border-gray-200 dark:border-gray-700',
                  'rounded-lg p-3',
                  'shadow-sm',
                  'transition-all duration-200',
                  'group-hover:shadow-md group-hover:border-brand-300 dark:group-hover:border-brand-600'
                )}
              >
                {/* Topic/Title */}
                <div className="font-medium text-gray-900 dark:text-white mb-1">
                  {log.topic}
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
                  {log.subject && (
                    <span className="inline-flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-gray-400" />
                      {log.subject}
                    </span>
                  )}
                  {log.difficulty && (
                    <span className="inline-flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-gray-400" />
                      <span className="capitalize">{log.difficulty}</span>
                    </span>
                  )}
                  {log.creditValue && (
                    <span className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 font-medium">
                      <span className="w-1 h-1 rounded-full bg-brand-400" />
                      +{log.creditValue} credits
                    </span>
                  )}
                </div>

                {/* Timestamp */}
                {log.createdAt && (
                  <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                    {timeAgo(log.createdAt)}
                  </div>
                )}
              </div>

              {/* Fade out effect for last item */}
              {isLast && (
                <div className="absolute left-[19px] top-10 h-8 w-0.5 bg-gradient-to-b from-gray-200 to-transparent dark:from-gray-700" />
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RecentActivity;
