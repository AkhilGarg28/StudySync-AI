import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Enhanced Progress component with linear and circular variants
 * Supports multiple sizes, color variants, and accessibility features
 * 
 * @param {Object} props
 * @param {'linear'|'circular'} props.type - Progress type
 * @param {number} props.value - Progress value (0-100)
 * @param {number} props.max - Maximum value (default: 100)
 * @param {'sm'|'md'|'lg'} props.size - Size variant
 * @param {'default'|'success'|'warning'|'error'} props.variant - Color variant
 * @param {boolean} props.showLabel - Show percentage label
 * @param {boolean} props.animated - Enable animations
 * @param {number} props.strokeWidth - Stroke width for circular (default: 8)
 * @param {string} props.label - Accessible label for screen readers
 * @param {string} props.className - Additional CSS classes
 */
const Progress = ({
  type = 'linear',
  value = 0,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  animated = true,
  strokeWidth = 8,
  label,
  className,
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;

  // Normalize value to 0-100 range
  const normalizedValue = Math.max(0, Math.min(100, (value / max) * 100));
  const percentage = Math.round(normalizedValue);

  // Variant colors
  const variantColors = {
    default: {
      bg: 'bg-brand-600',
      stroke: '#8b5cf6',
      text: 'text-brand-600',
    },
    success: {
      bg: 'bg-green-600',
      stroke: '#16a34a',
      text: 'text-green-600',
    },
    warning: {
      bg: 'bg-yellow-600',
      stroke: '#d97706',
      text: 'text-yellow-600',
    },
    error: {
      bg: 'bg-red-600',
      stroke: '#dc2626',
      text: 'text-red-600',
    },
  };

  if (type === 'circular') {
    return (
      <CircularProgress
        value={normalizedValue}
        percentage={percentage}
        size={size}
        variant={variant}
        variantColors={variantColors}
        showLabel={showLabel}
        strokeWidth={strokeWidth}
        shouldAnimate={shouldAnimate}
        label={label}
        className={className}
        {...props}
      />
    );
  }

  return (
    <LinearProgress
      value={normalizedValue}
      percentage={percentage}
      size={size}
      variant={variant}
      variantColors={variantColors}
      showLabel={showLabel}
      shouldAnimate={shouldAnimate}
      label={label}
      className={className}
      {...props}
    />
  );
};

/**
 * Linear Progress Bar Component
 */
const LinearProgress = ({
  value,
  percentage,
  size,
  variant,
  variantColors,
  showLabel,
  shouldAnimate,
  label,
  className,
  ...props
}) => {
  // Size styles for linear progress
  const sizeStyles = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  const labelSizeStyles = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={cn('w-full', className)} {...props}>
      <div
        className={cn(
          'relative w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden',
          sizeStyles[size]
        )}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || `Progress: ${percentage}%`}
      >
        {shouldAnimate ? (
          <motion.div
            className={cn(
              'h-full rounded-full',
              variantColors[variant].bg
            )}
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 20,
            }}
          />
        ) : (
          <div
            className={cn(
              'h-full rounded-full transition-all duration-300',
              variantColors[variant].bg
            )}
            style={{ width: `${value}%` }}
          />
        )}
      </div>
      
      {showLabel && (
        <div
          className={cn(
            'mt-1 font-medium',
            labelSizeStyles[size],
            variantColors[variant].text
          )}
          aria-hidden="true"
        >
          {percentage}%
        </div>
      )}
    </div>
  );
};

/**
 * Circular Progress Component
 */
const CircularProgress = ({
  value,
  percentage,
  size,
  variant,
  variantColors,
  showLabel,
  strokeWidth,
  shouldAnimate,
  label,
  className,
  ...props
}) => {
  // Size dimensions for circular progress
  const sizeDimensions = {
    sm: 48,
    md: 64,
    lg: 96,
  };

  const labelSizeStyles = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg',
  };

  const diameter = sizeDimensions[size];
  const radius = (diameter - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div
      className={cn('inline-flex items-center justify-center', className)}
      {...props}
    >
      <div className="relative" style={{ width: diameter, height: diameter }}>
        <svg
          width={diameter}
          height={diameter}
          className="transform -rotate-90"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label || `Progress: ${percentage}%`}
        >
          {/* Background circle */}
          <circle
            cx={diameter / 2}
            cy={diameter / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-200 dark:text-gray-700"
          />
          
          {/* Progress circle */}
          {shouldAnimate ? (
            <motion.circle
              cx={diameter / 2}
              cy={diameter / 2}
              r={radius}
              fill="none"
              stroke={variantColors[variant].stroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 20,
              }}
            />
          ) : (
            <circle
              cx={diameter / 2}
              cy={diameter / 2}
              r={radius}
              fill="none"
              stroke={variantColors[variant].stroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300"
            />
          )}
        </svg>
        
        {showLabel && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <span
              className={cn(
                'font-semibold',
                labelSizeStyles[size],
                variantColors[variant].text
              )}
            >
              {percentage}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

Progress.displayName = 'Progress';

export default Progress;
