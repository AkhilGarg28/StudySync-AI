/**
 * Usage examples for the cn (className) utility
 * 
 * This file demonstrates various ways to use the cn utility for merging
 * class names and resolving Tailwind CSS conflicts.
 */

import { cn } from './cn.js';

// ============================================================================
// BASIC USAGE
// ============================================================================

// Simple string concatenation
const example1 = cn('text-white', 'bg-blue-500', 'px-4', 'py-2');
// Result: 'text-white bg-blue-500 px-4 py-2'

// With conditional classes
const isActive = true;
const example2 = cn('base-class', isActive && 'active-class');
// Result: 'base-class active-class'

// With object syntax
const example3 = cn({
  'text-white': true,
  'bg-blue-500': true,
  'hidden': false,
});
// Result: 'text-white bg-blue-500'

// ============================================================================
// TAILWIND CONFLICT RESOLUTION
// ============================================================================

// Padding conflicts - later values override earlier ones
const example4 = cn('p-2', 'p-4');
// Result: 'p-4' (p-4 overrides p-2)

// Different padding directions don't conflict
const example5 = cn('px-2', 'py-4');
// Result: 'px-2 py-4' (both are kept)

// Text size and color are separate groups
const example6 = cn('text-sm', 'text-red-500');
// Result: 'text-sm text-red-500' (both are kept)

// Text color conflicts
const example7 = cn('text-red-500', 'text-blue-500');
// Result: 'text-blue-500' (blue overrides red)

// Background color conflicts
const example8 = cn('bg-white', 'bg-gray-100');
// Result: 'bg-gray-100' (gray overrides white)

// ============================================================================
// REAL-WORLD COMPONENT EXAMPLES
// ============================================================================

// Button component with variants
function Button({ variant = 'primary', size = 'md', className, children }) {
  const baseStyles = 'font-medium rounded transition-colors';
  
  const variants = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };
  
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };
  
  return (
    <button className={cn(baseStyles, variants[variant], sizes[size], className)}>
      {children}
    </button>
  );
}

// Usage:
// <Button variant="primary" size="lg" className="w-full">
//   Click me
// </Button>
// Result: 'font-medium rounded transition-colors bg-blue-500 text-white hover:bg-blue-600 px-6 py-3 text-lg w-full'

// Card component with conditional styling
function Card({ isHovered, isSelected, className, children }) {
  return (
    <div className={cn(
      'rounded-lg border p-4',
      'bg-white shadow-sm',
      isHovered && 'shadow-md',
      isSelected && 'border-blue-500 bg-blue-50',
      className
    )}>
      {children}
    </div>
  );
}

// Input component with states
function Input({ error, disabled, className, ...props }) {
  return (
    <input
      className={cn(
        'w-full px-3 py-2 rounded border',
        'focus:outline-none focus:ring-2',
        error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200',
        disabled && 'bg-gray-100 cursor-not-allowed opacity-50',
        className
      )}
      disabled={disabled}
      {...props}
    />
  );
}

// ============================================================================
// ADVANCED PATTERNS
// ============================================================================

// Responsive classes with overrides
const example9 = cn(
  'p-2',           // Base padding
  'md:p-4',        // Medium screens
  'lg:p-6',        // Large screens
  'p-8'            // This overrides only the base p-2, not the responsive ones
);
// Result: 'md:p-4 lg:p-6 p-8'

// Combining multiple conditional groups
const example10 = cn(
  'base-class',
  {
    'active': true,
    'disabled': false,
  },
  ['extra', 'classes'],
  true && 'conditional-class'
);
// Result: 'base-class active extra classes conditional-class'

// Dynamic theme switching
function ThemedButton({ theme, className }) {
  const themes = {
    light: 'bg-white text-gray-900 border-gray-300',
    dark: 'bg-gray-900 text-white border-gray-700',
  };
  
  return (
    <button className={cn(
      'px-4 py-2 rounded border',
      themes[theme],
      className
    )}>
      Themed Button
    </button>
  );
}

// ============================================================================
// TIPS AND BEST PRACTICES
// ============================================================================

/*
1. Order matters for conflicts:
   cn('p-2', 'p-4') => 'p-4' (last one wins)

2. Different properties don't conflict:
   cn('px-2', 'py-4') => 'px-2 py-4' (both kept)

3. Use object syntax for conditional classes:
   cn({ 'active': isActive, 'disabled': isDisabled })

4. Combine with component props:
   className={cn(baseStyles, variantStyles, className)}

5. Keep base styles first, overrides last:
   cn('base-class', conditionalClass, propClassName)

6. Use for component composition:
   const buttonClass = cn(Button.baseStyles, Button.variants[variant])

7. Works with any CSS framework, optimized for Tailwind:
   cn('bootstrap-class', 'custom-class', 'tailwind-class')
*/

export {
  Button,
  Card,
  Input,
  ThemedButton,
};
