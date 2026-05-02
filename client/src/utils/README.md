# Utility Functions

This directory contains utility functions used throughout the StudySync AI application.

## Available Utilities

### `cn.js` - Class Name Utility

A utility for merging class names with intelligent Tailwind CSS conflict resolution.

**Features:**
- ✅ Conditional class names (like `clsx`)
- ✅ Tailwind CSS conflict resolution (like `tailwind-merge`)
- ✅ Object syntax support
- ✅ Array flattening
- ✅ Zero dependencies

**Usage:**

```javascript
import { cn } from './utils/cn';

// Basic usage
cn('px-4 py-2', 'bg-blue-500 text-white')
// => 'px-4 py-2 bg-blue-500 text-white'

// Conditional classes
cn('base-class', isActive && 'active-class')
// => 'base-class active-class' (if isActive is true)

// Object syntax
cn({ 'text-white': true, 'hidden': false })
// => 'text-white'

// Conflict resolution
cn('p-2', 'p-4')
// => 'p-4' (p-4 overrides p-2)

cn('text-red-500', 'text-blue-500')
// => 'text-blue-500' (blue overrides red)

// Component usage
function Button({ variant, className }) {
  return (
    <button className={cn(
      'px-4 py-2 rounded',
      variant === 'primary' && 'bg-blue-500 text-white',
      variant === 'secondary' && 'bg-gray-200 text-gray-800',
      className
    )}>
      Click me
    </button>
  );
}
```

**Validates Requirements:**
- 17.4: React best practices (reusable utility functions)
- 17.9: Meaningful variable and function names

See `cn.example.js` for more usage examples.

### `animations.js` - Framer Motion Animation Variants

A comprehensive collection of reusable Framer Motion animation variants for consistent motion design across the application.

**Features:**
- ✅ Page transition animations with spring physics
- ✅ Stagger animations for lists and grids
- ✅ Modal animations (backdrop + content)
- ✅ Hover and tap interaction animations
- ✅ Scroll-triggered entrance animations
- ✅ Spring-based physics for natural motion

**Available Variants:**

**Page Transitions:**
- `pageVariants` - Initial, animate, and exit states for route changes
- `pageTransition` - Spring configuration for smooth page transitions

**Stagger Animations:**
- `containerVariants` - Container for staggered children
- `itemVariants` - Individual item animations in staggered lists

**Modal Animations:**
- `modalBackdropVariants` - Backdrop fade in/out
- `modalContentVariants` - Content scale and fade with spring physics

**Hover Animations:**
- `hoverScale` - Scale up on hover (1.02x)
- `hoverLift` - Lift up on hover (-4px)

**Tap Animations:**
- `tapScale` - Scale down on tap (0.98x)

**Scroll Animations:**
- `fadeInUp` - Fade in and slide up from bottom
- `fadeInLeft` - Fade in and slide from left
- `fadeInRight` - Fade in and slide from right
- `scaleIn` - Fade in with scale effect

**Usage:**

```javascript
import { motion } from 'framer-motion';
import { pageVariants, pageTransition, hoverScale, fadeInUp } from './utils/animations';

// Page transition
function Page() {
  return (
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
}

// Hover effect
function Card() {
  return (
    <motion.div
      whileHover={hoverScale}
      className="p-4 bg-white rounded-lg"
    >
      Hover me
    </motion.div>
  );
}

// Scroll animation
function Section() {
  return (
    <motion.div {...fadeInUp}>
      <h2>Fades in on scroll</h2>
    </motion.div>
  );
}
```

**Validates Requirements:**
- 12.1: Page transitions with fade and slide effects
- 12.2: Hover effects on interactive elements
- 12.3: List items with stagger effects
- 12.5: Modal appearances with scale and fade
- 12.8: Spring physics for natural motion
- 12.10: Entrance animations when elements enter viewport

See `animations.example.js` for more usage examples.

### `constants.js`

Application-wide constants including subjects, difficulties, and color mappings.

### `creditCalc.js`

Credit calculation utilities for upload rewards.

### `formatDate.js`

Date formatting utilities including relative time display.

## Testing

Run tests for utilities:

```bash
npm test                 # Run all tests once
npm run test:watch      # Run tests in watch mode
npm run test:ui         # Run tests with UI
```
