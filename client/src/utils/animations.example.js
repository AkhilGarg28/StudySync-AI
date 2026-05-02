/**
 * Animation Usage Examples
 * 
 * This file demonstrates how to use the animation variants from animations.js
 * with Framer Motion components.
 */

import { motion } from 'framer-motion';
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
  fadeInLeft,
  fadeInRight,
  scaleIn,
} from './animations';

// ============================================================================
// Example 1: Page Transitions
// ============================================================================

export const PageExample = () => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={pageTransition}
  >
    <h1>Page Content</h1>
  </motion.div>
);

// ============================================================================
// Example 2: Staggered List
// ============================================================================

export const StaggeredListExample = () => (
  <motion.ul
    variants={containerVariants}
    initial="hidden"
    animate="visible"
  >
    {['Item 1', 'Item 2', 'Item 3'].map((item, index) => (
      <motion.li key={index} variants={itemVariants}>
        {item}
      </motion.li>
    ))}
  </motion.ul>
);

// ============================================================================
// Example 3: Modal
// ============================================================================

export const ModalExample = ({ isOpen, onClose }) => (
  <>
    {isOpen && (
      <>
        {/* Backdrop */}
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        />
        
        {/* Modal Content */}
        <motion.div
          variants={modalContentVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 flex items-center justify-center"
        >
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2>Modal Title</h2>
            <p>Modal content goes here</p>
          </div>
        </motion.div>
      </>
    )}
  </>
);

// ============================================================================
// Example 4: Hover Effects
// ============================================================================

export const HoverScaleExample = () => (
  <motion.button
    whileHover={hoverScale}
    whileTap={tapScale}
    className="px-4 py-2 bg-blue-500 text-white rounded"
  >
    Hover Me (Scale)
  </motion.button>
);

export const HoverLiftExample = () => (
  <motion.div
    whileHover={hoverLift}
    className="p-4 bg-white rounded-lg shadow"
  >
    Hover Me (Lift)
  </motion.div>
);

// ============================================================================
// Example 5: Scroll Animations
// ============================================================================

export const ScrollAnimationsExample = () => (
  <div className="space-y-8">
    {/* Fade in from bottom */}
    <motion.div {...fadeInUp}>
      <h2>Fade In Up</h2>
    </motion.div>

    {/* Fade in from left */}
    <motion.div {...fadeInLeft}>
      <h2>Fade In Left</h2>
    </motion.div>

    {/* Fade in from right */}
    <motion.div {...fadeInRight}>
      <h2>Fade In Right</h2>
    </motion.div>

    {/* Scale in */}
    <motion.div {...scaleIn}>
      <h2>Scale In</h2>
    </motion.div>
  </div>
);

// ============================================================================
// Example 6: Card with Multiple Animations
// ============================================================================

export const AnimatedCardExample = () => (
  <motion.div
    {...fadeInUp}
    whileHover={hoverLift}
    whileTap={tapScale}
    className="p-6 bg-white rounded-lg shadow-lg cursor-pointer"
  >
    <h3>Animated Card</h3>
    <p>This card fades in on scroll, lifts on hover, and scales on tap</p>
  </motion.div>
);

// ============================================================================
// Example 7: Staggered Grid
// ============================================================================

export const StaggeredGridExample = () => (
  <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="grid grid-cols-3 gap-4"
  >
    {[1, 2, 3, 4, 5, 6].map((item) => (
      <motion.div
        key={item}
        variants={itemVariants}
        whileHover={hoverScale}
        className="p-4 bg-blue-100 rounded-lg"
      >
        Item {item}
      </motion.div>
    ))}
  </motion.div>
);
