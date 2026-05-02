import { motion } from 'framer-motion';
import { useReducedMotion } from './useReducedMotion';
import {
  pageVariants,
  pageTransition,
  containerVariants,
  itemVariants,
  modalBackdropVariants,
  modalContentVariants,
  hoverScale,
  hoverLift,
  tapScale,
  fadeInUp,
} from '../utils/animations';
import {
  getAccessibleVariants,
  getAccessibleTransition,
  getAccessibleHover,
  getAccessibleTap,
  getAccessibleAnimationConfig,
} from '../utils/accessibleAnimations';

/**
 * Example 1: Page with accessible animations
 * Demonstrates how to use the hook with page transitions
 */
export const AccessiblePage = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={getAccessibleVariants(pageVariants, prefersReducedMotion)}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={getAccessibleTransition(pageTransition, prefersReducedMotion)}
    >
      {children}
    </motion.div>
  );
};

/**
 * Example 2: Accessible list with stagger animation
 * Shows how to handle staggered animations with reduced motion
 */
export const AccessibleList = ({ items }) => {
  const prefersReducedMotion = useReducedMotion();

  const accessibleContainerVariants = {
    ...containerVariants,
    visible: {
      ...containerVariants.visible,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <motion.ul
      variants={accessibleContainerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((item, index) => (
        <motion.li
          key={index}
          variants={getAccessibleVariants(itemVariants, prefersReducedMotion)}
        >
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
};

/**
 * Example 3: Accessible modal
 * Demonstrates modal animations with reduced motion support
 */
export const AccessibleModal = ({ isOpen, onClose, title, children }) => {
  const prefersReducedMotion = useReducedMotion();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        variants={getAccessibleVariants(modalBackdropVariants, prefersReducedMotion)}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      />

      {/* Modal Content */}
      <motion.div
        variants={getAccessibleVariants(modalContentVariants, prefersReducedMotion)}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="fixed inset-0 flex items-center justify-center z-50 p-4"
      >
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <h2 className="text-2xl font-bold mb-4">{title}</h2>
          {children}
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 bg-brand-500 text-white rounded hover:bg-brand-600"
          >
            Close
          </button>
        </div>
      </motion.div>
    </>
  );
};

/**
 * Example 4: Accessible button with hover and tap effects
 * Shows how to handle interactive animations
 */
export const AccessibleButton = ({ children, onClick, variant = 'primary' }) => {
  const prefersReducedMotion = useReducedMotion();

  const config = getAccessibleAnimationConfig(
    {
      hover: hoverScale,
      tap: tapScale,
    },
    prefersReducedMotion
  );

  return (
    <motion.button
      onClick={onClick}
      whileHover={config.whileHover}
      whileTap={config.whileTap}
      className={`px-4 py-2 rounded font-medium ${
        variant === 'primary'
          ? 'bg-brand-500 text-white hover:bg-brand-600'
          : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
      }`}
    >
      {children}
    </motion.button>
  );
};

/**
 * Example 5: Accessible card with hover lift effect
 * Demonstrates card animations with reduced motion
 */
export const AccessibleCard = ({ title, description, onClick }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={getAccessibleHover(hoverLift, prefersReducedMotion)}
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

/**
 * Example 6: Accessible scroll animation
 * Shows how to handle scroll-triggered animations
 */
export const AccessibleScrollSection = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  const accessibleFadeInUp = {
    ...fadeInUp,
    initial: { 
      opacity: 0, 
      y: prefersReducedMotion ? 0 : 40 
    },
    whileInView: { 
      opacity: 1, 
      y: 0 
    },
    transition: { 
      duration: prefersReducedMotion ? 0 : 0.5 
    },
  };

  return (
    <motion.section {...accessibleFadeInUp}>
      {children}
    </motion.section>
  );
};

/**
 * Example 7: Complete dashboard with accessible animations
 * Demonstrates a full page implementation
 */
export const AccessibleDashboard = () => {
  const prefersReducedMotion = useReducedMotion();

  const stats = [
    { title: 'Study Hours', value: '24.5', trend: '+12%' },
    { title: 'Quizzes Taken', value: '18', trend: '+5%' },
    { title: 'Current Streak', value: '7 days', trend: '+2' },
  ];

  return (
    <AccessiblePage>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

        {/* Stats Grid with Stagger Animation */}
        <motion.div
          variants={getAccessibleVariants(containerVariants, prefersReducedMotion)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={getAccessibleVariants(itemVariants, prefersReducedMotion)}
            >
              <AccessibleCard
                title={stat.title}
                description={`${stat.value} (${stat.trend})`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll-triggered Section */}
        <AccessibleScrollSection>
          <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
          <p className="text-gray-600">Your recent study activities will appear here.</p>
        </AccessibleScrollSection>
      </div>
    </AccessiblePage>
  );
};

/**
 * Example 8: Conditional rendering based on motion preference
 * Shows how to completely disable animations for certain components
 */
export const ConditionalAnimationComponent = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  // If user prefers reduced motion, render without motion wrapper
  if (prefersReducedMotion) {
    return <div className="fade-in">{children}</div>;
  }

  // Otherwise, use full animations
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 25,
      }}
    >
      {children}
    </motion.div>
  );
};
