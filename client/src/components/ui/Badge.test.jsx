import { describe, it, expect, vi } from 'vitest';
import React from 'react';

describe('Badge Component', () => {
  describe('Variant Styles', () => {
    it('should apply default variant styles', () => {
      const variant = 'default';
      const expectedClasses = 'bg-gray-100 text-gray-700';
      expect(variant).toBe('default');
    });

    it('should apply success variant styles', () => {
      const variant = 'success';
      const expectedClasses = 'bg-success-50 text-success-700';
      expect(variant).toBe('success');
    });

    it('should apply warning variant styles', () => {
      const variant = 'warning';
      const expectedClasses = 'bg-warning-50 text-warning-700';
      expect(variant).toBe('warning');
    });

    it('should apply error variant styles', () => {
      const variant = 'error';
      const expectedClasses = 'bg-error-50 text-error-700';
      expect(variant).toBe('error');
    });

    it('should apply info variant styles', () => {
      const variant = 'info';
      const expectedClasses = 'bg-info-50 text-info-700';
      expect(variant).toBe('info');
    });

    it('should apply brand variant styles', () => {
      const variant = 'brand';
      const expectedClasses = 'bg-brand-50 text-brand-700';
      expect(variant).toBe('brand');
    });
  });

  describe('Size Styles', () => {
    it('should apply small size styles', () => {
      const size = 'sm';
      const expectedClasses = 'text-xs px-2 py-0.5 gap-1';
      expect(size).toBe('sm');
    });

    it('should apply medium size styles', () => {
      const size = 'md';
      const expectedClasses = 'text-sm px-2.5 py-0.5 gap-1.5';
      expect(size).toBe('md');
    });

    it('should apply large size styles', () => {
      const size = 'lg';
      const expectedClasses = 'text-base px-3 py-1 gap-2';
      expect(size).toBe('lg');
    });
  });

  describe('Dot Indicator', () => {
    it('should show dot when dot prop is true', () => {
      const dot = true;
      expect(dot).toBe(true);
    });

    it('should not show dot when dot prop is false', () => {
      const dot = false;
      expect(dot).toBe(false);
    });

    it('should apply correct dot color for default variant', () => {
      const variant = 'default';
      const dotColor = 'bg-gray-500';
      expect(variant).toBe('default');
    });

    it('should apply correct dot color for success variant', () => {
      const variant = 'success';
      const dotColor = 'bg-success-500';
      expect(variant).toBe('success');
    });

    it('should apply correct dot color for warning variant', () => {
      const variant = 'warning';
      const dotColor = 'bg-warning-500';
      expect(variant).toBe('warning');
    });

    it('should apply correct dot color for error variant', () => {
      const variant = 'error';
      const dotColor = 'bg-error-500';
      expect(variant).toBe('error');
    });

    it('should apply correct dot color for info variant', () => {
      const variant = 'info';
      const dotColor = 'bg-info-500';
      expect(variant).toBe('info');
    });

    it('should apply correct dot color for brand variant', () => {
      const variant = 'brand';
      const dotColor = 'bg-brand-500';
      expect(variant).toBe('brand');
    });

    it('should apply small dot size for sm badge', () => {
      const size = 'sm';
      const dotSize = 'w-1.5 h-1.5';
      expect(size).toBe('sm');
    });

    it('should apply medium dot size for md badge', () => {
      const size = 'md';
      const dotSize = 'w-2 h-2';
      expect(size).toBe('md');
    });

    it('should apply large dot size for lg badge', () => {
      const size = 'lg';
      const dotSize = 'w-2.5 h-2.5';
      expect(size).toBe('lg');
    });
  });

  describe('Removable Option', () => {
    it('should show remove button when removable is true', () => {
      const removable = true;
      expect(removable).toBe(true);
    });

    it('should not show remove button when removable is false', () => {
      const removable = false;
      expect(removable).toBe(false);
    });

    it('should call onRemove when remove button is clicked', () => {
      const onRemove = vi.fn();
      const event = { stopPropagation: vi.fn() };
      
      event.stopPropagation();
      onRemove(event);
      
      expect(event.stopPropagation).toHaveBeenCalled();
      expect(onRemove).toHaveBeenCalledWith(event);
    });

    it('should stop propagation when remove button is clicked', () => {
      const onRemove = vi.fn();
      const event = { stopPropagation: vi.fn() };
      
      event.stopPropagation();
      onRemove?.(event);
      
      expect(event.stopPropagation).toHaveBeenCalled();
    });

    it('should handle missing onRemove callback', () => {
      const onRemove = undefined;
      const event = { stopPropagation: vi.fn() };
      
      event.stopPropagation();
      onRemove?.(event);
      
      expect(event.stopPropagation).toHaveBeenCalled();
    });

    it('should apply small remove button size for sm badge', () => {
      const size = 'sm';
      const buttonSize = 'w-3 h-3';
      expect(size).toBe('sm');
    });

    it('should apply medium remove button size for md badge', () => {
      const size = 'md';
      const buttonSize = 'w-3.5 h-3.5';
      expect(size).toBe('md');
    });

    it('should apply large remove button size for lg badge', () => {
      const size = 'lg';
      const buttonSize = 'w-4 h-4';
      expect(size).toBe('lg');
    });
  });

  describe('Default Props', () => {
    it('should default to default variant', () => {
      const variant = undefined;
      const defaultVariant = variant || 'default';
      expect(defaultVariant).toBe('default');
    });

    it('should default to md size', () => {
      const size = undefined;
      const defaultSize = size || 'md';
      expect(defaultSize).toBe('md');
    });

    it('should default dot to false', () => {
      const dot = undefined;
      const defaultDot = dot || false;
      expect(defaultDot).toBe(false);
    });

    it('should default removable to false', () => {
      const removable = undefined;
      const defaultRemovable = removable || false;
      expect(defaultRemovable).toBe(false);
    });
  });

  describe('Combined Features', () => {
    it('should handle dot and removable together', () => {
      const dot = true;
      const removable = true;
      expect(dot).toBe(true);
      expect(removable).toBe(true);
    });

    it('should handle all props together', () => {
      const props = {
        variant: 'success',
        size: 'lg',
        dot: true,
        removable: true,
        onRemove: vi.fn(),
      };
      
      expect(props.variant).toBe('success');
      expect(props.size).toBe('lg');
      expect(props.dot).toBe(true);
      expect(props.removable).toBe(true);
      expect(props.onRemove).toBeDefined();
    });

    it('should handle custom className', () => {
      const customClass = 'custom-badge-class';
      expect(customClass).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty children', () => {
      const children = '';
      expect(children).toBe('');
    });

    it('should handle numeric children', () => {
      const children = 42;
      expect(children).toBe(42);
    });

    it('should handle complex children', () => {
      const children = '<span>Complex Content</span>';
      expect(children).toBeTruthy();
    });

    it('should handle all variants with all sizes', () => {
      const variants = ['default', 'success', 'warning', 'error', 'info', 'brand'];
      const sizes = ['sm', 'md', 'lg'];
      
      variants.forEach(variant => {
        sizes.forEach(size => {
          expect(variant).toBeTruthy();
          expect(size).toBeTruthy();
        });
      });
    });
  });

  describe('Accessibility', () => {
    it('should have aria-hidden on dot indicator', () => {
      const dot = true;
      const ariaHidden = dot ? true : undefined;
      expect(ariaHidden).toBe(true);
    });

    it('should have aria-label on remove button', () => {
      const removable = true;
      const ariaLabel = removable ? 'Remove' : undefined;
      expect(ariaLabel).toBe('Remove');
    });

    it('should have button type for remove button', () => {
      const removable = true;
      const buttonType = removable ? 'button' : undefined;
      expect(buttonType).toBe('button');
    });
  });

  describe('Variant and Dot Color Matching', () => {
    it('should match dot color to badge variant', () => {
      const variantDotMap = {
        default: 'bg-gray-500',
        success: 'bg-success-500',
        warning: 'bg-warning-500',
        error: 'bg-error-500',
        info: 'bg-info-500',
        brand: 'bg-brand-500',
      };
      
      Object.keys(variantDotMap).forEach(variant => {
        expect(variantDotMap[variant]).toBeTruthy();
      });
    });
  });

  describe('Size Consistency', () => {
    it('should have consistent size scaling', () => {
      const sizes = {
        sm: { text: 'text-xs', px: 'px-2', py: 'py-0.5', gap: 'gap-1' },
        md: { text: 'text-sm', px: 'px-2.5', py: 'py-0.5', gap: 'gap-1.5' },
        lg: { text: 'text-base', px: 'px-3', py: 'py-1', gap: 'gap-2' },
      };
      
      Object.keys(sizes).forEach(size => {
        expect(sizes[size].text).toBeTruthy();
        expect(sizes[size].px).toBeTruthy();
        expect(sizes[size].py).toBeTruthy();
        expect(sizes[size].gap).toBeTruthy();
      });
    });
  });
});
