import { useEffect, useState } from 'react';

/**
 * Custom hook to detect user's motion preferences
 * Detects the prefers-reduced-motion media query and returns a boolean
 * indicating whether reduced motion is preferred for accessibility
 * 
 * @returns {boolean} True if user prefers reduced motion, false otherwise
 */
export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Create media query to detect reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Set initial value
    setPrefersReducedMotion(mediaQuery.matches);

    // Handler for media query changes
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    // Listen for changes to the media query
    mediaQuery.addEventListener('change', handleChange);
    
    // Cleanup listener on unmount
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
};
