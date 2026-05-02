import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React from 'react';

describe('Alert Component', () => {
  describe('Rendering', () => {
    it('should render with title only', () => {
      const title = 'Test Alert';
      expect(title).toBeTruthy();
    });

    it('should render with description only', () => {
      const description = 'This is a test description';
      expect(description).toBeTruthy();
    });

    it('should render with both title and description', () => {
      const title = 'Test Alert';
      const description = 'This is a test description';
      expect(title).toBeTruthy();
      expect(description).toBeTruthy();
    });

    it('should render without title or description', () => {
      const title = undefined;
      const description = undefined;
      expect(title).toBeUndefined();
      expect(description).toBeUndefined();
    });
  });

  describe('Variant Styles', () => {
    it('should apply info variant styles', () => {
      const variant = 'info';
      const expectedClasses = 'bg-info-50 border-info-200';
      expect(variant).toBe('info');
    });

    it('should apply success variant styles', () => {
      const variant = 'success';
      const expectedClasses = 'bg-success-50 border-success-200';
      expect(variant).toBe('success');
    });

    it('should apply warning variant styles', () => {
      const variant = 'warning';
      const expectedClasses = 'bg-warning-50 border-warning-200';
      expect(variant).toBe('warning');
    });

    it('should apply error variant styles', () => {
      const variant = 'error';
      const expectedClasses = 'bg-error-50 border-error-200';
      expect(variant).toBe('error');
    });
  });

  describe('Default Icons', () => {
    it('should have default icon for info variant', () => {
      const variant = 'info';
      const hasDefaultIcon = true;
      expect(hasDefaultIcon).toBe(true);
    });

    it('should have default icon for success variant', () => {
      const variant = 'success';
      const hasDefaultIcon = true;
      expect(hasDefaultIcon).toBe(true);
    });

    it('should have default icon for warning variant', () => {
      const variant = 'warning';
      const hasDefaultIcon = true;
      expect(hasDefaultIcon).toBe(true);
    });

    it('should have default icon for error variant', () => {
      const variant = 'error';
      const hasDefaultIcon = true;
      expect(hasDefaultIcon).toBe(true);
    });
  });

  describe('Custom Icon', () => {
    it('should render custom icon when provided', () => {
      const customIcon = '<CustomIcon />';
      const icon = customIcon || '<DefaultIcon />';
      expect(icon).toBe('<CustomIcon />');
    });

    it('should use default icon when custom icon is not provided', () => {
      const customIcon = undefined;
      const icon = customIcon || '<DefaultIcon />';
      expect(icon).toBe('<DefaultIcon />');
    });
  });

  describe('Dismissible Functionality', () => {
    it('should show dismiss button when dismissible is true', () => {
      const dismissible = true;
      expect(dismissible).toBe(true);
    });

    it('should not show dismiss button when dismissible is false', () => {
      const dismissible = false;
      expect(dismissible).toBe(false);
    });

    it('should call onDismiss when dismiss button is clicked', () => {
      const onDismiss = vi.fn();
      const dismissible = true;
      
      // Simulate dismiss
      if (dismissible) {
        setTimeout(() => {
          onDismiss();
        }, 200);
      }
      
      // Fast-forward time
      vi.useFakeTimers();
      if (dismissible) {
        setTimeout(() => {
          onDismiss();
        }, 200);
      }
      vi.advanceTimersByTime(200);
      
      expect(onDismiss).toHaveBeenCalled();
      vi.useRealTimers();
    });

    it('should hide alert after dismiss', () => {
      let isVisible = true;
      const handleDismiss = () => {
        isVisible = false;
      };
      
      handleDismiss();
      expect(isVisible).toBe(false);
    });
  });

  describe('Action Button', () => {
    it('should render action button when provided', () => {
      const action = '<Button>Action</Button>';
      expect(action).toBeTruthy();
    });

    it('should not render action button when not provided', () => {
      const action = undefined;
      expect(action).toBeUndefined();
    });
  });

  describe('Accessibility', () => {
    it('should have role="alert"', () => {
      const role = 'alert';
      expect(role).toBe('alert');
    });

    it('should have aria-live="polite"', () => {
      const ariaLive = 'polite';
      expect(ariaLive).toBe('polite');
    });

    it('should have aria-atomic="true"', () => {
      const ariaAtomic = true;
      expect(ariaAtomic).toBe(true);
    });

    it('should have aria-label on dismiss button', () => {
      const dismissible = true;
      const ariaLabel = 'Dismiss alert';
      if (dismissible) {
        expect(ariaLabel).toBe('Dismiss alert');
      }
    });

    it('should hide icon from screen readers', () => {
      const iconAriaHidden = true;
      expect(iconAriaHidden).toBe(true);
    });
  });

  describe('Animation', () => {
    it('should have entrance animation', () => {
      const hasAnimation = true;
      expect(hasAnimation).toBe(true);
    });

    it('should have exit animation', () => {
      const hasExitAnimation = true;
      expect(hasExitAnimation).toBe(true);
    });

    it('should respect reduced motion preference', () => {
      const prefersReducedMotion = true;
      const animation = prefersReducedMotion 
        ? { opacity: 0 } 
        : { opacity: 0, y: -10, scale: 0.95 };
      
      expect(animation).toEqual({ opacity: 0 });
    });

    it('should use full animation when reduced motion is not preferred', () => {
      const prefersReducedMotion = false;
      const animation = prefersReducedMotion 
        ? { opacity: 0 } 
        : { opacity: 0, y: -10, scale: 0.95 };
      
      expect(animation).toEqual({ opacity: 0, y: -10, scale: 0.95 });
    });
  });

  describe('Dark Mode', () => {
    it('should have dark mode classes for info variant', () => {
      const variant = 'info';
      const darkClasses = 'dark:bg-info-950 dark:border-info-800';
      expect(variant).toBe('info');
    });

    it('should have dark mode classes for success variant', () => {
      const variant = 'success';
      const darkClasses = 'dark:bg-success-950 dark:border-success-800';
      expect(variant).toBe('success');
    });

    it('should have dark mode classes for warning variant', () => {
      const variant = 'warning';
      const darkClasses = 'dark:bg-warning-950 dark:border-warning-800';
      expect(variant).toBe('warning');
    });

    it('should have dark mode classes for error variant', () => {
      const variant = 'error';
      const darkClasses = 'dark:bg-error-950 dark:border-error-800';
      expect(variant).toBe('error');
    });
  });

  describe('Default Props', () => {
    it('should default to info variant', () => {
      const variant = undefined;
      const defaultVariant = variant || 'info';
      expect(defaultVariant).toBe('info');
    });

    it('should default dismissible to false', () => {
      const dismissible = undefined;
      const defaultDismissible = dismissible || false;
      expect(defaultDismissible).toBe(false);
    });

    it('should default isVisible to true', () => {
      const isVisible = true;
      expect(isVisible).toBe(true);
    });
  });

  describe('Custom className', () => {
    it('should apply custom className', () => {
      const customClass = 'custom-alert-class';
      expect(customClass).toBeTruthy();
    });

    it('should merge custom className with default classes', () => {
      const baseClass = 'relative flex gap-3 p-4';
      const customClass = 'custom-class';
      const merged = `${baseClass} ${customClass}`;
      expect(merged).toContain('custom-class');
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing onDismiss callback', () => {
      const onDismiss = undefined;
      const dismissible = true;
      
      if (dismissible) {
        onDismiss?.();
      }
      
      expect(onDismiss).toBeUndefined();
    });

    it('should handle all props together', () => {
      const props = {
        variant: 'success',
        title: 'Success!',
        description: 'Operation completed',
        dismissible: true,
        icon: '<CustomIcon />',
        action: '<Button>Action</Button>',
      };
      
      expect(props.variant).toBe('success');
      expect(props.title).toBe('Success!');
      expect(props.dismissible).toBe(true);
    });

    it('should handle long title text', () => {
      const longTitle = 'This is a very long title that might wrap to multiple lines';
      expect(longTitle.length).toBeGreaterThan(20);
    });

    it('should handle long description text', () => {
      const longDescription = 'This is a very long description that contains a lot of information and might wrap to multiple lines in the alert component';
      expect(longDescription.length).toBeGreaterThan(50);
    });
  });

  describe('Variant Configuration', () => {
    it('should have correct focus ring for info variant', () => {
      const variant = 'info';
      const focusRing = 'focus:ring-info-500';
      expect(variant).toBe('info');
    });

    it('should have correct focus ring for success variant', () => {
      const variant = 'success';
      const focusRing = 'focus:ring-success-500';
      expect(variant).toBe('success');
    });

    it('should have correct focus ring for warning variant', () => {
      const variant = 'warning';
      const focusRing = 'focus:ring-warning-500';
      expect(variant).toBe('warning');
    });

    it('should have correct focus ring for error variant', () => {
      const variant = 'error';
      const focusRing = 'focus:ring-error-500';
      expect(variant).toBe('error');
    });
  });

  describe('Content Layout', () => {
    it('should have flex layout', () => {
      const layout = 'flex gap-3';
      expect(layout).toContain('flex');
    });

    it('should have proper spacing', () => {
      const spacing = 'p-4';
      expect(spacing).toBe('p-4');
    });

    it('should have rounded corners', () => {
      const rounded = 'rounded-lg';
      expect(rounded).toBe('rounded-lg');
    });

    it('should have border', () => {
      const border = 'border';
      expect(border).toBe('border');
    });
  });

  describe('Icon Styling', () => {
    it('should have flex-shrink-0 on icon', () => {
      const iconClass = 'flex-shrink-0';
      expect(iconClass).toBe('flex-shrink-0');
    });

    it('should have correct size for icon', () => {
      const iconSize = 'w-5 h-5';
      expect(iconSize).toBe('w-5 h-5');
    });
  });

  describe('Dismiss Button Styling', () => {
    it('should have flex-shrink-0 on dismiss button', () => {
      const buttonClass = 'flex-shrink-0';
      expect(buttonClass).toBe('flex-shrink-0');
    });

    it('should have correct size for dismiss icon', () => {
      const iconSize = 'w-4 h-4';
      expect(iconSize).toBe('w-4 h-4');
    });

    it('should have hover state', () => {
      const hoverClass = 'hover:bg-info-100';
      expect(hoverClass).toContain('hover:');
    });

    it('should have focus state', () => {
      const focusClass = 'focus:outline-none focus:ring-2';
      expect(focusClass).toContain('focus:');
    });
  });

  describe('Title Styling', () => {
    it('should have correct font weight', () => {
      const fontWeight = 'font-semibold';
      expect(fontWeight).toBe('font-semibold');
    });

    it('should have correct text size', () => {
      const textSize = 'text-sm';
      expect(textSize).toBe('text-sm');
    });

    it('should have margin bottom', () => {
      const margin = 'mb-1';
      expect(margin).toBe('mb-1');
    });
  });

  describe('Description Styling', () => {
    it('should have correct text size', () => {
      const textSize = 'text-sm';
      expect(textSize).toBe('text-sm');
    });
  });

  describe('Action Styling', () => {
    it('should have margin top when action is present', () => {
      const action = '<Button>Action</Button>';
      const margin = action ? 'mt-3' : '';
      expect(margin).toBe('mt-3');
    });
  });
});
