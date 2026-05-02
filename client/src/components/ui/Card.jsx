import React from 'react';
import { cn } from '../../utils/cn';

/**
 * Enhanced Card component with variants, padding options, and sub-components
 * 
 * @param {Object} props
 * @param {'default'|'bordered'|'elevated'|'glass'} props.variant - Card style variant
 * @param {'none'|'sm'|'md'|'lg'} props.padding - Card padding size
 * @param {boolean} props.hoverable - Enable hover lift animation
 * @param {boolean} props.clickable - Make card clickable with cursor pointer
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onClick - Click handler
 */
const Card = React.forwardRef(({
  variant = 'default',
  padding = 'md',
  hoverable = false,
  clickable = false,
  children,
  className,
  onClick,
  ...props
}, ref) => {
  // Base styles
  const baseStyles = 'rounded-xl transition-all duration-200 bg-white dark:bg-gray-800';
  
  // Variant styles
  const variantStyles = {
    default: 'border border-gray-200 dark:border-gray-700 shadow-sm',
    bordered: 'border-2 border-gray-300 dark:border-gray-600',
    elevated: 'border border-gray-100 dark:border-gray-700 shadow-lg',
    glass: 'border border-white/20 dark:border-gray-700/50 backdrop-blur-md bg-white/80 dark:bg-gray-800/80 shadow-xl',
  };
  
  // Padding styles
  const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };
  
  // Hover styles
  const hoverStyles = hoverable ? 'hover:shadow-xl hover:-translate-y-1' : '';
  
  // Clickable styles
  const clickableStyles = clickable || onClick ? 'cursor-pointer' : '';
  
  // Combine all styles
  const cardClasses = cn(
    baseStyles,
    variantStyles[variant],
    paddingStyles[padding],
    hoverStyles,
    clickableStyles,
    className
  );
  
  return (
    <div
      ref={ref}
      className={cardClasses}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(e);
        }
      } : undefined}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

/**
 * Card Header sub-component
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Header content
 * @param {React.ReactNode} props.actions - Optional action buttons/elements
 * @param {string} props.className - Additional CSS classes
 */
const CardHeader = React.forwardRef(({
  children,
  actions,
  className,
  ...props
}, ref) => {
  const headerClasses = cn(
    'flex items-center justify-between',
    'pb-3 mb-3',
    'border-b border-gray-200 dark:border-gray-700',
    className
  );
  
  return (
    <div ref={ref} className={headerClasses} {...props}>
      <div className="flex-1">
        {children}
      </div>
      {actions && (
        <div className="flex items-center gap-2 ml-4">
          {actions}
        </div>
      )}
    </div>
  );
});

CardHeader.displayName = 'Card.Header';

/**
 * Card Body sub-component
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Body content
 * @param {string} props.className - Additional CSS classes
 */
const CardBody = React.forwardRef(({
  children,
  className,
  ...props
}, ref) => {
  const bodyClasses = cn(
    'text-gray-700 dark:text-gray-300',
    className
  );
  
  return (
    <div ref={ref} className={bodyClasses} {...props}>
      {children}
    </div>
  );
});

CardBody.displayName = 'Card.Body';

/**
 * Card Footer sub-component
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Footer content
 * @param {string} props.className - Additional CSS classes
 */
const CardFooter = React.forwardRef(({
  children,
  className,
  ...props
}, ref) => {
  const footerClasses = cn(
    'flex items-center justify-between',
    'pt-3 mt-3',
    'border-t border-gray-200 dark:border-gray-700',
    className
  );
  
  return (
    <div ref={ref} className={footerClasses} {...props}>
      {children}
    </div>
  );
});

CardFooter.displayName = 'Card.Footer';

// Attach sub-components to Card
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
