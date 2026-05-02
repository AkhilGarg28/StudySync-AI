import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * Tooltip component with smart positioning and accessibility support
 * Validates: Requirements 2.7, 16.2
 * 
 * @param {Object} props
 * @param {string|React.ReactNode} props.content - Tooltip content to display
 * @param {'top'|'bottom'|'left'|'right'} props.placement - Preferred tooltip placement
 * @param {number} props.delay - Delay in milliseconds before showing tooltip
 * @param {React.ReactNode} props.children - Element that triggers the tooltip
 * @param {string} props.className - Additional CSS classes for tooltip
 */
const Tooltip = ({
  content,
  placement = 'top',
  delay = 200,
  children,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [actualPlacement, setActualPlacement] = useState(placement);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const timeoutRef = useRef(null);
  const triggerRef = useRef(null);
  const tooltipRef = useRef(null);
  const tooltipId = useRef(`tooltip-${Math.random().toString(36).substr(2, 9)}`);

  // Calculate smart positioning
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current || !tooltipRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const gap = 8; // Gap between trigger and tooltip

    let newPlacement = placement;
    let top = 0;
    let left = 0;

    // Calculate position based on placement
    const positions = {
      top: {
        top: triggerRect.top - tooltipRect.height - gap,
        left: triggerRect.left + (triggerRect.width - tooltipRect.width) / 2,
      },
      bottom: {
        top: triggerRect.bottom + gap,
        left: triggerRect.left + (triggerRect.width - tooltipRect.width) / 2,
      },
      left: {
        top: triggerRect.top + (triggerRect.height - tooltipRect.height) / 2,
        left: triggerRect.left - tooltipRect.width - gap,
      },
      right: {
        top: triggerRect.top + (triggerRect.height - tooltipRect.height) / 2,
        left: triggerRect.right + gap,
      },
    };

    // Get initial position
    let pos = positions[placement];
    top = pos.top;
    left = pos.left;

    // Smart positioning: adjust if off-screen
    // Check vertical overflow
    if (placement === 'top' && top < 0) {
      // Switch to bottom if no space on top
      newPlacement = 'bottom';
      pos = positions.bottom;
      top = pos.top;
      left = pos.left;
    } else if (placement === 'bottom' && top + tooltipRect.height > viewportHeight) {
      // Switch to top if no space on bottom
      newPlacement = 'top';
      pos = positions.top;
      top = pos.top;
      left = pos.left;
    }

    // Check horizontal overflow
    if (placement === 'left' && left < 0) {
      // Switch to right if no space on left
      newPlacement = 'right';
      pos = positions.right;
      top = pos.top;
      left = pos.left;
    } else if (placement === 'right' && left + tooltipRect.width > viewportWidth) {
      // Switch to left if no space on right
      newPlacement = 'left';
      pos = positions.left;
      top = pos.top;
      left = pos.left;
    }

    // Adjust horizontal position to keep tooltip in viewport
    if (left < 0) {
      left = gap;
    } else if (left + tooltipRect.width > viewportWidth) {
      left = viewportWidth - tooltipRect.width - gap;
    }

    // Adjust vertical position to keep tooltip in viewport
    if (top < 0) {
      top = gap;
    } else if (top + tooltipRect.height > viewportHeight) {
      top = viewportHeight - tooltipRect.height - gap;
    }

    setActualPlacement(newPlacement);
    setPosition({ top, left });
  }, [placement]);

  // Show tooltip with delay
  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  // Hide tooltip immediately
  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  // Handle keyboard focus
  const handleFocus = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const handleBlur = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  // Recalculate position when tooltip becomes visible
  useEffect(() => {
    if (isVisible) {
      calculatePosition();
    }
  }, [isVisible, calculatePosition]);

  // Recalculate on window resize
  useEffect(() => {
    if (!isVisible) return;

    const handleResize = () => {
      calculatePosition();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, true);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize, true);
    };
  }, [isVisible, calculatePosition]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Arrow position styles based on placement
  const arrowStyles = {
    top: 'bottom-[-4px] left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent',
    bottom: 'top-[-4px] left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent',
    left: 'right-[-4px] top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent',
    right: 'left-[-4px] top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent',
  };

  // Animation variants based on placement
  const tooltipVariants = {
    top: {
      hidden: { opacity: 0, y: 4, scale: 0.95 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    bottom: {
      hidden: { opacity: 0, y: -4, scale: 0.95 },
      visible: { opacity: 1, y: 0, scale: 1 },
    },
    left: {
      hidden: { opacity: 0, x: 4, scale: 0.95 },
      visible: { opacity: 1, x: 0, scale: 1 },
    },
    right: {
      hidden: { opacity: 0, x: -4, scale: 0.95 },
      visible: { opacity: 1, x: 0, scale: 1 },
    },
  };

  return (
    <>
      {/* Trigger element */}
      <span
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-describedby={isVisible ? tooltipId.current : undefined}
        className="inline-block"
      >
        {children}
      </span>

      {/* Tooltip portal */}
      <AnimatePresence>
        {isVisible && content && (
          <motion.div
            ref={tooltipRef}
            id={tooltipId.current}
            role="tooltip"
            className={cn(
              'fixed z-50 px-3 py-2 text-sm font-medium text-white',
              'bg-gray-900 dark:bg-gray-700 rounded-lg shadow-lg',
              'pointer-events-none',
              className
            )}
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
            }}
            variants={tooltipVariants[actualPlacement]}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 25,
            }}
          >
            {content}
            
            {/* Arrow pointer */}
            <span
              className={cn(
                'absolute w-0 h-0',
                'border-4 border-gray-900 dark:border-gray-700',
                arrowStyles[actualPlacement]
              )}
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

Tooltip.displayName = 'Tooltip';

export default Tooltip;
