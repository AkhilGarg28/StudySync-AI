import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Enhanced Alert component for displaying important messages
 * Validates: Requirements 2.10, 12.2
 * 
 * @param {Object} props
 * @param {'info'|'success'|'warning'|'error'} props.variant - Alert style variant
 * @param {string} props.title - Alert title
 * @param {string} props.description - Alert description text
 * @param {boolean} props.dismissible - Show dismiss button
 * @param {function} props.onDismiss - Callback when alert is dismissed
 * @param {React.ReactNode} props.icon - Custom icon (overrides default variant icon)
 * @param {React.ReactNode} props.action - Optional action button or element
 * @param {string} props.className - Additional CSS classes
 */
const Alert = ({
  variant = 'info',
  title,
  description,
  dismissible = false,
  onDismiss,
  icon,
  action,
  className,
  ...props
}) => {
  const [isVisible, setIsVisible] = React.useState(true);
  const prefersReducedMotion = useReducedMotion();

  // Variant styles with colors and default icons
  const variantConfig = {
    info: {
      container: 'bg-info-50 border-info-200 dark:bg-info-900 dark:border-info-700',
      icon: 'text-info-600 dark:text-info-400',
      title: 'text-info-900 dark:text-info-100',
      description: 'text-info-700 dark:text-info-300',
      button: 'text-info-600 hover:bg-info-100 dark:text-info-400 dark:hover:bg-info-800',
      defaultIcon: (
        <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    success: {
      container: 'bg-success-50 border-success-200 dark:bg-success-900 dark:border-success-700',
      icon: 'text-success-600 dark:text-success-400',
      title: 'text-success-900 dark:text-success-100',
      description: 'text-success-700 dark:text-success-300',
      button: 'text-success-600 hover:bg-success-100 dark:text-success-400 dark:hover:bg-success-800',
      defaultIcon: (
        <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    warning: {
      container: 'bg-warning-50 border-warning-200 dark:bg-warning-900 dark:border-warning-700',
      icon: 'text-warning-600 dark:text-warning-400',
      title: 'text-warning-900 dark:text-warning-100',
      description: 'text-warning-700 dark:text-warning-300',
      button: 'text-warning-600 hover:bg-warning-100 dark:text-warning-400 dark:hover:bg-warning-800',
      defaultIcon: (
        <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
    },
    error: {
      container: 'bg-error-50 border-error-200 dark:bg-error-900 dark:border-error-700',
      icon: 'text-error-600 dark:text-error-400',
      title: 'text-error-900 dark:text-error-100',
      description: 'text-error-700 dark:text-error-300',
      button: 'text-error-600 hover:bg-error-100 dark:text-error-400 dark:hover:bg-error-800',
      defaultIcon: (
        <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  };

  const config = variantConfig[variant];

  // Handle dismiss
  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => {
      onDismiss?.();
    }, 200); // Wait for exit animation
  };

  // Animation variants
  const alertVariants = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.95 },
    animate: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 },
    exit: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 },
  };

  const alertTransition = {
    type: 'spring',
    stiffness: 300,
    damping: 25,
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="alert"
          aria-live="polite"
          aria-atomic="true"
          className={cn(
            'relative flex gap-3 p-4 rounded-lg border',
            config.container,
            className
          )}
          variants={alertVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={alertTransition}
          {...props}
        >
          {/* Icon */}
          <div className={cn('flex-shrink-0', config.icon)} aria-hidden="true">
            {icon || config.defaultIcon}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {title && (
              <h3 className={cn('text-sm font-semibold mb-1', config.title)}>
                {title}
              </h3>
            )}
            {description && (
              <p className={cn('text-sm', config.description)}>
                {description}
              </p>
            )}
            {action && (
              <div className="mt-3">
                {action}
              </div>
            )}
          </div>

          {/* Dismiss button */}
          {dismissible && (
            <button
              type="button"
              onClick={handleDismiss}
              className={cn(
                'flex-shrink-0 p-1 rounded-md transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-offset-2',
                config.button,
                variant === 'info' && 'focus:ring-info-500',
                variant === 'success' && 'focus:ring-success-500',
                variant === 'warning' && 'focus:ring-warning-500',
                variant === 'error' && 'focus:ring-error-500'
              )}
              aria-label="Dismiss alert"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

Alert.displayName = 'Alert';

export default Alert;
