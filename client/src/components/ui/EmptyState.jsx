import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Enhanced EmptyState component for displaying helpful messages when there's no content
 * Validates: Requirements 2.12, 12.2, 12.9, 16.2, 16.3
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.icon - Icon or illustration to display
 * @param {string} props.title - Main heading text
 * @param {string} props.description - Descriptive text explaining the empty state
 * @param {React.ReactNode} props.action - Optional call-to-action button or element
 * @param {React.ReactNode} props.illustration - Optional custom illustration (overrides icon)
 * @param {string} props.className - Additional CSS classes
 */
const EmptyState = ({
  icon,
  title,
  description,
  action,
  illustration,
  className,
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Default icon if none provided
  const defaultIcon = (
    <svg
      className="w-16 h-16 text-gray-400 dark:text-gray-600"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    </svg>
  );

  // Animation variants
  const containerVariants = {
    initial: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 20 },
    animate: prefersReducedMotion
      ? { opacity: 1 }
      : {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: 'easeOut',
            staggerChildren: 0.1,
          },
        },
  };

  const itemVariants = {
    initial: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 10 },
    animate: prefersReducedMotion
      ? { opacity: 1 }
      : {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.3,
            ease: 'easeOut',
          },
        },
  };

  return (
    <motion.div
      className={cn(
        'flex flex-col items-center justify-center text-center',
        'px-4 py-12 sm:px-6 lg:px-8',
        'min-h-[400px]',
        className
      )}
      variants={containerVariants}
      initial="initial"
      animate="animate"
      role="status"
      aria-live="polite"
      {...props}
    >
      {/* Icon or Illustration */}
      <motion.div
        className="mb-6"
        variants={itemVariants}
        aria-hidden="true"
      >
        {illustration || icon || defaultIcon}
      </motion.div>

      {/* Title */}
      {title && (
        <motion.h3
          className={cn(
            'text-xl sm:text-2xl font-semibold',
            'text-gray-900 dark:text-white',
            'mb-2'
          )}
          variants={itemVariants}
        >
          {title}
        </motion.h3>
      )}

      {/* Description */}
      {description && (
        <motion.p
          className={cn(
            'text-base sm:text-lg',
            'text-gray-600 dark:text-gray-400',
            'max-w-md mx-auto',
            'mb-6'
          )}
          variants={itemVariants}
        >
          {description}
        </motion.p>
      )}

      {/* Action */}
      {action && (
        <motion.div
          variants={itemVariants}
        >
          {action}
        </motion.div>
      )}
    </motion.div>
  );
};

EmptyState.displayName = 'EmptyState';

export default EmptyState;
