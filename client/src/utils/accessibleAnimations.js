/**
 * Accessible Animation Utilities
 * 
 * Helper functions that automatically adjust animations based on user's
 * reduced motion preferences for WCAG AA compliance.
 * 
 * @module accessibleAnimations
 */

/**
 * Creates animation variants that respect reduced motion preferences
 * 
 * @param {Object} variants - Standard animation variants
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {Object} Adjusted animation variants
 * 
 * @example
 * const variants = getAccessibleVariants(pageVariants, prefersReducedMotion);
 */
export const getAccessibleVariants = (variants, prefersReducedMotion) => {
  if (!prefersReducedMotion) {
    return variants;
  }

  // Create reduced motion versions of variants
  const reducedVariants = {};
  
  for (const [key, value] of Object.entries(variants)) {
    if (typeof value === 'object') {
      reducedVariants[key] = {
        ...value,
        // Remove transform animations
        x: 0,
        y: 0,
        scale: 1,
        rotate: 0,
        // Keep opacity for fade effects
        opacity: value.opacity,
      };
    } else {
      reducedVariants[key] = value;
    }
  }

  return reducedVariants;
};

/**
 * Creates transition config that respects reduced motion preferences
 * 
 * @param {Object} transition - Standard transition config
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {Object} Adjusted transition config
 * 
 * @example
 * const transition = getAccessibleTransition(pageTransition, prefersReducedMotion);
 */
export const getAccessibleTransition = (transition, prefersReducedMotion) => {
  if (!prefersReducedMotion) {
    return transition;
  }

  return {
    ...transition,
    duration: 0,
    type: 'tween',
  };
};

/**
 * Creates hover animation that respects reduced motion preferences
 * 
 * @param {Object} hoverAnimation - Standard hover animation
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {Object} Adjusted hover animation
 * 
 * @example
 * const hover = getAccessibleHover(hoverScale, prefersReducedMotion);
 */
export const getAccessibleHover = (hoverAnimation, prefersReducedMotion) => {
  if (!prefersReducedMotion) {
    return hoverAnimation;
  }

  // Return empty object to disable hover animations
  return {};
};

/**
 * Creates tap animation that respects reduced motion preferences
 * 
 * @param {Object} tapAnimation - Standard tap animation
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {Object} Adjusted tap animation
 * 
 * @example
 * const tap = getAccessibleTap(tapScale, prefersReducedMotion);
 */
export const getAccessibleTap = (tapAnimation, prefersReducedMotion) => {
  if (!prefersReducedMotion) {
    return tapAnimation;
  }

  // Return empty object to disable tap animations
  return {};
};

/**
 * Gets animation duration based on reduced motion preference
 * 
 * @param {number} duration - Standard duration in seconds
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {number} Adjusted duration
 * 
 * @example
 * const duration = getAccessibleDuration(0.3, prefersReducedMotion);
 */
export const getAccessibleDuration = (duration, prefersReducedMotion) => {
  return prefersReducedMotion ? 0 : duration;
};

/**
 * Gets stagger delay based on reduced motion preference
 * 
 * @param {number} delay - Standard stagger delay in seconds
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {number} Adjusted stagger delay
 * 
 * @example
 * const stagger = getAccessibleStagger(0.1, prefersReducedMotion);
 */
export const getAccessibleStagger = (delay, prefersReducedMotion) => {
  return prefersReducedMotion ? 0 : delay;
};

/**
 * Creates a complete accessible animation config
 * 
 * @param {Object} config - Animation configuration
 * @param {Object} config.variants - Animation variants
 * @param {Object} config.transition - Transition config
 * @param {Object} config.hover - Hover animation
 * @param {Object} config.tap - Tap animation
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {Object} Complete accessible animation config
 * 
 * @example
 * const config = getAccessibleAnimationConfig({
 *   variants: pageVariants,
 *   transition: pageTransition,
 *   hover: hoverScale,
 *   tap: tapScale
 * }, prefersReducedMotion);
 */
export const getAccessibleAnimationConfig = (config, prefersReducedMotion) => {
  return {
    variants: config.variants 
      ? getAccessibleVariants(config.variants, prefersReducedMotion) 
      : undefined,
    transition: config.transition 
      ? getAccessibleTransition(config.transition, prefersReducedMotion) 
      : undefined,
    whileHover: config.hover 
      ? getAccessibleHover(config.hover, prefersReducedMotion) 
      : undefined,
    whileTap: config.tap 
      ? getAccessibleTap(config.tap, prefersReducedMotion) 
      : undefined,
  };
};
