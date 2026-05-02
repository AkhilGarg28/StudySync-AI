/**
 * Framer Motion Animation Variants
 * 
 * Reusable animation configurations for consistent motion design across the application.
 * All animations use spring physics for natural, fluid motion.
 * 
 * @module animations
 */

// ============================================================================
// Page Transitions
// ============================================================================

/**
 * Page transition variants for route changes
 * Validates: Requirements 12.1
 */
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

/**
 * Spring-based transition configuration for page animations
 * Validates: Requirements 12.8
 */
export const pageTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

// ============================================================================
// Stagger Animations
// ============================================================================

/**
 * Container variants for staggered children animations
 * Validates: Requirements 12.3
 */
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/**
 * Item variants for staggered list animations
 * Validates: Requirements 12.3
 */
export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// ============================================================================
// Modal Animations
// ============================================================================

/**
 * Backdrop fade animation for modal overlays
 * Validates: Requirements 12.5
 */
export const modalBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

/**
 * Modal content animation with scale and fade
 * Validates: Requirements 12.5, 12.8
 */
export const modalContentVariants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 25,
    },
  },
};

// ============================================================================
// Hover Animations
// ============================================================================

/**
 * Scale animation for hover interactions
 * Validates: Requirements 12.2
 */
export const hoverScale = {
  scale: 1.02,
  transition: { type: 'spring', stiffness: 400 },
};

/**
 * Lift animation for hover interactions
 * Validates: Requirements 12.2
 */
export const hoverLift = {
  y: -4,
  transition: { type: 'spring', stiffness: 400 },
};

// ============================================================================
// Tap Animations
// ============================================================================

/**
 * Scale animation for tap/press feedback
 * Validates: Requirements 12.2
 */
export const tapScale = {
  scale: 0.98,
};

// ============================================================================
// Scroll Animations
// ============================================================================

/**
 * Fade in and slide up animation triggered on scroll
 * Validates: Requirements 12.10
 */
export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};

/**
 * Fade in from left animation triggered on scroll
 * Validates: Requirements 12.10
 */
export const fadeInLeft = {
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};

/**
 * Fade in from right animation triggered on scroll
 * Validates: Requirements 12.10
 */
export const fadeInRight = {
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};

/**
 * Scale in animation triggered on scroll
 * Validates: Requirements 12.10
 */
export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};
