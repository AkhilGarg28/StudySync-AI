import React from 'react';
import { cn } from '../../utils/cn';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Skeleton loading component for displaying placeholder content while data is loading
 * Supports multiple variants (text, circular, rectangular) with shimmer animation
 * 
 * @param {Object} props
 * @param {'text'|'circular'|'rectangular'} props.variant - Shape variant
 * @param {string|number} props.width - Width (CSS value or number in px)
 * @param {string|number} props.height - Height (CSS value or number in px)
 * @param {number} props.count - Number of skeleton elements to render
 * @param {string} props.className - Additional CSS classes
 */
const Skeleton = ({
  variant = 'text',
  width,
  height,
  count = 1,
  className,
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Base styles for all variants
  const baseStyles = 'bg-gray-200 dark:bg-gray-700';
  
  // Animation styles (shimmer effect)
  const animationStyles = prefersReducedMotion
    ? ''
    : 'animate-pulse';

  // Variant-specific styles
  const variantStyles = {
    text: 'rounded h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-md',
  };

  // Convert width/height to CSS values
  const getSize = (size) => {
    if (typeof size === 'number') return `${size}px`;
    return size;
  };

  // Build style object
  const style = {
    ...(width && { width: getSize(width) }),
    ...(height && { height: getSize(height) }),
  };

  // For circular variant, ensure width and height are equal
  if (variant === 'circular' && width && !height) {
    style.height = style.width;
  }

  // Render single skeleton element
  const renderSkeleton = (index) => (
    <div
      key={index}
      className={cn(
        baseStyles,
        variantStyles[variant],
        animationStyles,
        className
      )}
      style={style}
      role="status"
      aria-label="Loading..."
      aria-live="polite"
      {...props}
    >
      <span className="sr-only">Loading...</span>
    </div>
  );

  // Render multiple skeletons if count > 1
  if (count > 1) {
    return (
      <div className="space-y-2" role="status" aria-label="Loading content...">
        {Array.from({ length: count }, (_, index) => renderSkeleton(index))}
      </div>
    );
  }

  return renderSkeleton(0);
};

Skeleton.displayName = 'Skeleton';

export default Skeleton;
