import React, { useState } from 'react';
import { cn } from '../../utils/cn';

/**
 * Enhanced Avatar component with sizes, status indicators, and fallback support
 * 
 * @param {Object} props
 * @param {string} props.src - Image URL
 * @param {string} props.alt - Alt text for image (also used for initials fallback)
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|'2xl'} props.size - Avatar size
 * @param {'online'|'offline'|'away'|'busy'} props.status - Status indicator
 * @param {string} props.fallback - Custom fallback text (defaults to initials from alt)
 * @param {'circle'|'square'} props.shape - Avatar shape
 * @param {string} props.className - Additional CSS classes
 */
const Avatar = React.forwardRef(({
  src,
  alt = 'User',
  size = 'md',
  status,
  fallback,
  shape = 'circle',
  className,
  ...props
}, ref) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Size styles
  const sizeStyles = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-24 h-24 text-3xl',
  };

  // Shape styles
  const shapeStyles = {
    circle: 'rounded-full',
    square: 'rounded-lg',
  };

  // Status indicator sizes
  const statusSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5',
  };

  // Status colors
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
  };

  // Generate initials from alt text or fallback
  const getInitials = () => {
    if (fallback) return fallback;
    
    const words = alt.trim().split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
      return `${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    return alt.trim().slice(0, 2).toUpperCase();
  };

  // Base container styles
  const containerClasses = cn(
    'relative inline-flex items-center justify-center flex-shrink-0',
    sizeStyles[size],
    className
  );

  // Avatar styles
  const avatarClasses = cn(
    'flex items-center justify-center font-semibold',
    'bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300',
    'transition-all duration-200',
    sizeStyles[size],
    shapeStyles[shape],
    'overflow-hidden'
  );

  // Image styles
  const imageClasses = cn(
    'w-full h-full object-cover',
    shapeStyles[shape],
    imageLoaded ? 'opacity-100' : 'opacity-0',
    'transition-opacity duration-200'
  );

  // Status indicator styles
  const statusClasses = cn(
    'absolute bottom-0 right-0',
    'border-2 border-white dark:border-gray-800',
    'rounded-full',
    statusSizes[size],
    status && statusColors[status]
  );

  // Handle image load error
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(false);
  };

  // Handle image load success
  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  return (
    <div ref={ref} className={containerClasses} {...props}>
      <div className={avatarClasses}>
        {src && !imageError ? (
          <>
            <img
              src={src}
              alt={alt}
              className={imageClasses}
              onError={handleImageError}
              onLoad={handleImageLoad}
            />
            {!imageLoaded && (
              <span className="absolute inset-0 flex items-center justify-center">
                {getInitials()}
              </span>
            )}
          </>
        ) : (
          <span>{getInitials()}</span>
        )}
      </div>
      
      {status && (
        <span
          className={statusClasses}
          aria-label={`Status: ${status}`}
          role="status"
        />
      )}
    </div>
  );
});

Avatar.displayName = 'Avatar';

export default Avatar;
