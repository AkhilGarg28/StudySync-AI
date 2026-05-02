import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Dropdown component with keyboard navigation and accessibility support
 * Validates: Requirements 2.8, 16.1, 16.2
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.trigger - Element that triggers the dropdown
 * @param {Array<{label: string, value: any, icon?: ReactNode, disabled?: boolean, divider?: boolean}>} props.items - Dropdown menu items
 * @param {function} props.onSelect - Callback when item is selected (value, item)
 * @param {'default'|'primary'|'secondary'} props.variant - Visual style variant
 * @param {'bottom-left'|'bottom-right'|'top-left'|'top-right'} props.placement - Menu placement relative to trigger
 * @param {boolean} props.closeOnSelect - Close menu after selecting an item
 * @param {string} props.className - Additional CSS classes for menu
 * @param {string} props.triggerClassName - Additional CSS classes for trigger wrapper
 */
const Dropdown = ({
  trigger,
  items = [],
  onSelect,
  variant = 'default',
  placement = 'bottom-left',
  closeOnSelect = true,
  className,
  triggerClassName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const dropdownRef = useRef(null);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const menuId = useRef(`dropdown-menu-${Math.random().toString(36).substr(2, 9)}`);
  const prefersReducedMotion = useReducedMotion();

  // Filter out dividers and disabled items for keyboard navigation
  const selectableItems = items.filter(item => !item.divider && !item.disabled);

  // Calculate menu position
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current || !menuRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const menuRect = menuRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const gap = 4;

    let top = 0;
    let left = 0;

    // Calculate based on placement
    switch (placement) {
      case 'bottom-left':
        top = triggerRect.bottom + gap;
        left = triggerRect.left;
        break;
      case 'bottom-right':
        top = triggerRect.bottom + gap;
        left = triggerRect.right - menuRect.width;
        break;
      case 'top-left':
        top = triggerRect.top - menuRect.height - gap;
        left = triggerRect.left;
        break;
      case 'top-right':
        top = triggerRect.top - menuRect.height - gap;
        left = triggerRect.right - menuRect.width;
        break;
      default:
        top = triggerRect.bottom + gap;
        left = triggerRect.left;
    }

    // Adjust if menu goes off-screen horizontally
    if (left < gap) {
      left = gap;
    } else if (left + menuRect.width > viewportWidth - gap) {
      left = viewportWidth - menuRect.width - gap;
    }

    // Adjust if menu goes off-screen vertically
    if (top < gap) {
      top = gap;
    } else if (top + menuRect.height > viewportHeight - gap) {
      top = viewportHeight - menuRect.height - gap;
    }

    setPosition({ top, left });
  }, [placement]);

  // Toggle dropdown
  const toggleDropdown = useCallback(() => {
    setIsOpen(prev => !prev);
    setFocusedIndex(-1);
  }, []);

  // Close dropdown
  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setFocusedIndex(-1);
    triggerRef.current?.focus();
  }, []);

  // Handle item selection
  const handleSelect = useCallback((item, index) => {
    if (item.disabled || item.divider) return;

    onSelect?.(item.value, item);
    
    if (closeOnSelect) {
      closeDropdown();
    }
  }, [onSelect, closeOnSelect, closeDropdown]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    if (!isOpen) {
      // Open dropdown with Enter, Space, or Arrow Down
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setIsOpen(true);
        setFocusedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        closeDropdown();
        break;

      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex(prev => {
          const nextIndex = prev + 1;
          return nextIndex >= selectableItems.length ? 0 : nextIndex;
        });
        break;

      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex(prev => {
          const nextIndex = prev - 1;
          return nextIndex < 0 ? selectableItems.length - 1 : nextIndex;
        });
        break;

      case 'Home':
        e.preventDefault();
        setFocusedIndex(0);
        break;

      case 'End':
        e.preventDefault();
        setFocusedIndex(selectableItems.length - 1);
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < selectableItems.length) {
          handleSelect(selectableItems[focusedIndex], focusedIndex);
        }
        break;

      case 'Tab':
        closeDropdown();
        break;

      default:
        break;
    }
  }, [isOpen, focusedIndex, selectableItems, handleSelect, closeDropdown]);

  // Click outside to close
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, closeDropdown]);

  // Calculate position when menu opens
  useEffect(() => {
    if (isOpen) {
      calculatePosition();
    }
  }, [isOpen, calculatePosition]);

  // Recalculate position on window resize
  useEffect(() => {
    if (!isOpen) return;

    const handleResize = () => {
      calculatePosition();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, true);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize, true);
    };
  }, [isOpen, calculatePosition]);

  // Focus management for keyboard navigation
  useEffect(() => {
    if (isOpen && focusedIndex >= 0 && itemRefs.current[focusedIndex]) {
      itemRefs.current[focusedIndex].focus();
    }
  }, [isOpen, focusedIndex]);

  // Variant styles for menu
  const variantStyles = {
    default: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
    primary: 'bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800',
    secondary: 'bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600',
  };

  // Animation variants
  const menuVariants = prefersReducedMotion ? {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  } : {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 25,
      },
    },
  };

  return (
    <div ref={dropdownRef} className="relative inline-block">
      {/* Trigger */}
      <div
        ref={triggerRef}
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        role="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={menuId.current}
        tabIndex={0}
        className={cn(
          'inline-flex items-center cursor-pointer',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 rounded-lg',
          triggerClassName
        )}
      >
        {trigger}
      </div>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            id={menuId.current}
            role="menu"
            aria-orientation="vertical"
            className={cn(
              'fixed z-50 min-w-[12rem] rounded-lg shadow-lg overflow-hidden',
              variantStyles[variant],
              className
            )}
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
            }}
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="py-1">
              {items.map((item, index) => {
                // Render divider
                if (item.divider) {
                  return (
                    <div
                      key={`divider-${index}`}
                      className="my-1 border-t border-gray-200 dark:border-gray-700"
                      role="separator"
                    />
                  );
                }

                // Find the index in selectable items
                const selectableIndex = selectableItems.findIndex(
                  si => si.value === item.value && si.label === item.label
                );
                const isFocused = selectableIndex === focusedIndex;

                return (
                  <button
                    key={item.value || index}
                    ref={el => {
                      if (selectableIndex >= 0) {
                        itemRefs.current[selectableIndex] = el;
                      }
                    }}
                    role="menuitem"
                    tabIndex={-1}
                    disabled={item.disabled}
                    onClick={() => handleSelect(item, selectableIndex)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2 text-sm text-left',
                      'transition-colors duration-150',
                      item.disabled
                        ? 'opacity-50 cursor-not-allowed'
                        : cn(
                            'cursor-pointer',
                            isFocused
                              ? 'bg-brand-100 dark:bg-brand-900 text-brand-900 dark:text-brand-100'
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          ),
                      'focus:outline-none focus:bg-brand-100 dark:focus:bg-brand-900'
                    )}
                  >
                    {item.icon && (
                      <span className="inline-flex items-center flex-shrink-0" aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                    <span className="flex-1">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

Dropdown.displayName = 'Dropdown';

export default Dropdown;
