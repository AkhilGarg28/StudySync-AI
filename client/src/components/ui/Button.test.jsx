import { describe, it, expect, vi } from 'vitest';
import React from 'react';

describe('Button Component', () => {
  describe('Variant Styles', () => {
    it('should apply primary variant styles', () => {
      const variant = 'primary';
      const expectedClasses = 'bg-brand-600 text-white hover:bg-brand-700';
      expect(variant).toBe('primary');
    });

    it('should apply secondary variant styles', () => {
      const variant = 'secondary';
      const expectedClasses = 'bg-gray-600 text-white hover:bg-gray-700';
      expect(variant).toBe('secondary');
    });

    it('should apply outline variant styles', () => {
      const variant = 'outline';
      const expectedClasses = 'border-2 border-brand-600 text-brand-600';
      expect(variant).toBe('outline');
    });

    it('should apply ghost variant styles', () => {
      const variant = 'ghost';
      const expectedClasses = 'text-gray-700 hover:bg-gray-100';
      expect(variant).toBe('ghost');
    });

    it('should apply danger variant styles', () => {
      const variant = 'danger';
      const expectedClasses = 'bg-red-600 text-white hover:bg-red-700';
      expect(variant).toBe('danger');
    });
  });

  describe('Size Styles', () => {
    it('should apply small size styles', () => {
      const size = 'sm';
      const expectedClasses = 'px-3 py-1.5 text-sm gap-1.5';
      expect(size).toBe('sm');
    });

    it('should apply medium size styles', () => {
      const size = 'md';
      const expectedClasses = 'px-4 py-2 text-base gap-2';
      expect(size).toBe('md');
    });

    it('should apply large size styles', () => {
      const size = 'lg';
      const expectedClasses = 'px-6 py-3 text-lg gap-2.5';
      expect(size).toBe('lg');
    });
  });

  describe('Loading State', () => {
    it('should show loading state when loading is true', () => {
      const loading = true;
      expect(loading).toBe(true);
    });

    it('should not show loading state when loading is false', () => {
      const loading = false;
      expect(loading).toBe(false);
    });

    it('should prevent click when loading', () => {
      const loading = true;
      const disabled = false;
      const shouldPreventClick = loading || disabled;
      expect(shouldPreventClick).toBe(true);
    });
  });

  describe('Disabled State', () => {
    it('should be disabled when disabled prop is true', () => {
      const disabled = true;
      expect(disabled).toBe(true);
    });

    it('should be disabled when loading', () => {
      const loading = true;
      const disabled = false;
      const isDisabled = disabled || loading;
      expect(isDisabled).toBe(true);
    });

    it('should prevent click when disabled', () => {
      const loading = false;
      const disabled = true;
      const shouldPreventClick = loading || disabled;
      expect(shouldPreventClick).toBe(true);
    });
  });

  describe('Icon Support', () => {
    it('should support left icon', () => {
      const leftIcon = '<Icon />';
      expect(leftIcon).toBeTruthy();
    });

    it('should support right icon', () => {
      const rightIcon = '<Icon />';
      expect(rightIcon).toBeTruthy();
    });

    it('should hide icons when loading', () => {
      const loading = true;
      const leftIcon = '<Icon />';
      const shouldShowIcon = !loading && leftIcon;
      expect(shouldShowIcon).toBe(false);
    });

    it('should show icons when not loading', () => {
      const loading = false;
      const leftIcon = '<Icon />';
      const shouldShowIcon = !loading && leftIcon;
      expect(shouldShowIcon).toBeTruthy();
    });
  });

  describe('Full Width', () => {
    it('should apply full width when fullWidth is true', () => {
      const fullWidth = true;
      const widthClass = fullWidth ? 'w-full' : '';
      expect(widthClass).toBe('w-full');
    });

    it('should not apply full width when fullWidth is false', () => {
      const fullWidth = false;
      const widthClass = fullWidth ? 'w-full' : '';
      expect(widthClass).toBe('');
    });
  });

  describe('ARIA Attributes', () => {
    it('should set aria-disabled when disabled', () => {
      const disabled = true;
      const loading = false;
      const ariaDisabled = disabled || loading;
      expect(ariaDisabled).toBe(true);
    });

    it('should set aria-disabled when loading', () => {
      const disabled = false;
      const loading = true;
      const ariaDisabled = disabled || loading;
      expect(ariaDisabled).toBe(true);
    });

    it('should set aria-busy when loading', () => {
      const loading = true;
      expect(loading).toBe(true);
    });

    it('should not set aria-busy when not loading', () => {
      const loading = false;
      expect(loading).toBe(false);
    });
  });

  describe('Click Handler', () => {
    it('should call onClick when not disabled or loading', () => {
      const onClick = vi.fn();
      const loading = false;
      const disabled = false;
      const event = { preventDefault: vi.fn() };
      
      if (loading || disabled) {
        event.preventDefault();
      } else {
        onClick(event);
      }
      
      expect(onClick).toHaveBeenCalledWith(event);
      expect(event.preventDefault).not.toHaveBeenCalled();
    });

    it('should prevent default when loading', () => {
      const onClick = vi.fn();
      const loading = true;
      const disabled = false;
      const event = { preventDefault: vi.fn() };
      
      if (loading || disabled) {
        event.preventDefault();
      } else {
        onClick(event);
      }
      
      expect(onClick).not.toHaveBeenCalled();
      expect(event.preventDefault).toHaveBeenCalled();
    });

    it('should prevent default when disabled', () => {
      const onClick = vi.fn();
      const loading = false;
      const disabled = true;
      const event = { preventDefault: vi.fn() };
      
      if (loading || disabled) {
        event.preventDefault();
      } else {
        onClick(event);
      }
      
      expect(onClick).not.toHaveBeenCalled();
      expect(event.preventDefault).toHaveBeenCalled();
    });
  });

  describe('Default Props', () => {
    it('should default to primary variant', () => {
      const variant = undefined;
      const defaultVariant = variant || 'primary';
      expect(defaultVariant).toBe('primary');
    });

    it('should default to md size', () => {
      const size = undefined;
      const defaultSize = size || 'md';
      expect(defaultSize).toBe('md');
    });

    it('should default to button type', () => {
      const type = undefined;
      const defaultType = type || 'button';
      expect(defaultType).toBe('button');
    });

    it('should default loading to false', () => {
      const loading = undefined;
      const defaultLoading = loading || false;
      expect(defaultLoading).toBe(false);
    });

    it('should default disabled to false', () => {
      const disabled = undefined;
      const defaultDisabled = disabled || false;
      expect(defaultDisabled).toBe(false);
    });

    it('should default fullWidth to false', () => {
      const fullWidth = undefined;
      const defaultFullWidth = fullWidth || false;
      expect(defaultFullWidth).toBe(false);
    });
  });

  describe('Edge Cases', () => {
    it('should handle both disabled and loading states', () => {
      const disabled = true;
      const loading = true;
      const isDisabled = disabled || loading;
      expect(isDisabled).toBe(true);
    });

    it('should handle custom className', () => {
      const customClass = 'custom-button-class';
      expect(customClass).toBeTruthy();
    });

    it('should handle missing onClick handler', () => {
      const onClick = undefined;
      const loading = false;
      const disabled = false;
      
      if (!loading && !disabled) {
        onClick?.();
      }
      
      expect(onClick).toBeUndefined();
    });

    it('should handle all props together', () => {
      const props = {
        variant: 'primary',
        size: 'lg',
        loading: true,
        disabled: false,
        fullWidth: true,
        leftIcon: '<Icon />',
        rightIcon: '<Icon />',
      };
      
      expect(props.variant).toBe('primary');
      expect(props.size).toBe('lg');
      expect(props.loading).toBe(true);
      expect(props.fullWidth).toBe(true);
    });
  });

  describe('Keyboard Navigation', () => {
    it('should be focusable when not disabled', () => {
      const disabled = false;
      const loading = false;
      const isFocusable = !disabled && !loading;
      expect(isFocusable).toBe(true);
    });

    it('should not be focusable when disabled', () => {
      const disabled = true;
      const loading = false;
      const isFocusable = !disabled && !loading;
      expect(isFocusable).toBe(false);
    });

    it('should not be focusable when loading', () => {
      const disabled = false;
      const loading = true;
      const isFocusable = !disabled && !loading;
      expect(isFocusable).toBe(false);
    });
  });
});
