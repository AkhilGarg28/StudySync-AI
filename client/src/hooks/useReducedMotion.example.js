import { motion } from 'framer-motion';
import { useReducedMotion } from './useReducedMotion';

/**
 * Example 1: Conditional animation in a component
 * Disables animations when user prefers reduced motion
 */
export const AnimatedCard = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.3,
        type: prefersReducedMotion ? 'tween' : 'spring',
      }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Example 2: Using with animation variants
 * Provides different animation variants based on motion preference
 */
export const AnimatedList = ({ items }) => {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.3,
      },
    },
  };

  return (
    <motion.ul
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((item, index) => (
        <motion.li key={index} variants={itemVariants}>
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
};

/**
 * Example 3: Conditional hover effects
 * Disables hover animations when user prefers reduced motion
 */
export const AnimatedButton = ({ children, onClick }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      onClick={onClick}
      whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
      whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.button>
  );
};

/**
 * Example 4: Using in custom animation logic
 * Adjusts animation parameters based on motion preference
 */
export const CustomAnimatedComponent = () => {
  const prefersReducedMotion = useReducedMotion();

  const getAnimationConfig = () => {
    if (prefersReducedMotion) {
      return {
        duration: 0,
        ease: 'linear',
        scale: 1,
      };
    }
    
    return {
      duration: 0.5,
      ease: 'easeInOut',
      scale: 1.1,
    };
  };

  const config = getAnimationConfig();

  return (
    <motion.div
      animate={{ scale: config.scale }}
      transition={{ duration: config.duration, ease: config.ease }}
    >
      Content with conditional animation
    </motion.div>
  );
};

/**
 * Example 5: Completely disabling animations
 * Renders static content when reduced motion is preferred
 */
export const ConditionalAnimation = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    // Render without motion wrapper
    return <div>{children}</div>;
  }

  // Render with animations
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};
