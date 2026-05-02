import React from 'react';
import { cn } from '../../utils/cn';

/**
 * Badge component for labels and status indicators
 * 
 * @param {Object} props
 * @param {'default'|'success'|'warning'|'error'|'info'|'brand'} props.variant - Badge color variant
 * @param {'sm'|'md'|'lg'} props.size - Badge size
 * @param {boolean} props.dot - Show dot indicator
 * @param {boolean} props.removable - Show remove button
 * @param {Function} props.onRemove - Callback when remove button is clicked
 * @param {React.ReactNode} props.children - Badge content
 * @param {string} props.className - Additional CSS classes
 */
const Badge = ({
  variant = 'default',
  size = 'md',
  dot = false,
  removable = false,
  onRemove,
  children,
  className,
  ...props
}) => {
  // Base styles
  const baseStyles = 'inline-flex items-center font-medium rounded-full transition-colors';
  
  // Variant styles
  const variantStyles = {
    default: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    success: 'bg-success-50 text-success-700 dark:bg-success-900/20 dark:text-success-400',
    warning: 'bg-warning-50 text-warning-700 dark:bg-warning-900/20 dark:text-warning-400',
    error: 'bg-error-50 text-error-700 dark:bg-error-900/20 dark:text-error-400',
    info: 'bg-info-50 text-info-700 dark:bg-info-900/20 dark:text-info-400',
    brand: 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400',
  };
  
  // Size styles
  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-2.5 py-0.5 gap-1.5',
    lg: 'text-base px-3 py-1 gap-2',
  };
  
  // Dot indicator styles
  const dotStyles = {
    default: 'bg-gray-500',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
    info: 'bg-info-500',
    brand: 'bg-brand-500',
  };
  
  // Dot size based on badge size
  const dotSizeStyles = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  };
  
  // Remove button size based on badge size
  const removeButtonSizeStyles = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };
  
  // Combine all styles
  const badgeClasses = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );
  
  // Handle remove click
  const handleRemove = (e) => {
    e.stopPropagation();
    onRemove?.(e);
  };
  
  return (
    <span className={badgeClasses} {...props}>
      {dot && (
        <span 
          className={cn(
            'rounded-full',
            dotStyles[variant],
            dotSizeStyles[size]
          )}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
      {removable && (
        <button
          type="button"
          onClick={handleRemove}
          className={cn(
            'inline-flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1',
            removeButtonSizeStyles[size]
          )}
          aria-label="Remove"
        >
          <svg 
            className="w-full h-full" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>
      )}
    </span>
  );
};

Badge.displayName = 'Badge';

export default Badge;
