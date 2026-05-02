import { describe, it, expect } from 'vitest';
import {
  getAccessibleVariants,
  getAccessibleTransition,
  getAccessibleHover,
  getAccessibleTap,
  getAccessibleDuration,
  getAccessibleStagger,
  getAccessibleAnimationConfig,
} from './accessibleAnimations';

describe('accessibleAnimations utilities', () => {
  describe('getAccessibleVariants', () => {
    it('should return original variants when reduced motion is false', () => {
      const variants = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
      };
      const result = getAccessibleVariants(variants, false);
      expect(result).toEqual(variants);
    });

    it('should remove transform animations when reduced motion is true', () => {
      const variants = {
        initial: { opacity: 0, y: 20, x: 10, scale: 0.9 },
        animate: { opacity: 1, y: 0, x: 0, scale: 1 },
      };
      const result = getAccessibleVariants(variants, true);
      
      expect(result.initial).toEqual({ opacity: 0, y: 0, x: 0, scale: 1, rotate: 0 });
      expect(result.animate).toEqual({ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0 });
    });

    it('should preserve opacity values when reduced motion is true', () => {
      const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      };
      const result = getAccessibleVariants(variants, true);
      
      expect(result.hidden.opacity).toBe(0);
      expect(result.visible.opacity).toBe(1);
    });
  });

  describe('getAccessibleTransition', () => {
    it('should return original transition when reduced motion is false', () => {
      const transition = {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      };
      const result = getAccessibleTransition(transition, false);
      expect(result).toEqual(transition);
    });

    it('should set duration to 0 when reduced motion is true', () => {
      const transition = {
        type: 'spring',
        stiffness: 300,
        damping: 30,
        duration: 0.5,
      };
      const result = getAccessibleTransition(transition, true);
      
      expect(result.duration).toBe(0);
      expect(result.type).toBe('tween');
    });
  });

  describe('getAccessibleHover', () => {
    it('should return original hover animation when reduced motion is false', () => {
      const hover = { scale: 1.05, y: -4 };
      const result = getAccessibleHover(hover, false);
      expect(result).toEqual(hover);
    });

    it('should return empty object when reduced motion is true', () => {
      const hover = { scale: 1.05, y: -4 };
      const result = getAccessibleHover(hover, true);
      expect(result).toEqual({});
    });
  });

  describe('getAccessibleTap', () => {
    it('should return original tap animation when reduced motion is false', () => {
      const tap = { scale: 0.95 };
      const result = getAccessibleTap(tap, false);
      expect(result).toEqual(tap);
    });

    it('should return empty object when reduced motion is true', () => {
      const tap = { scale: 0.95 };
      const result = getAccessibleTap(tap, true);
      expect(result).toEqual({});
    });
  });

  describe('getAccessibleDuration', () => {
    it('should return original duration when reduced motion is false', () => {
      const result = getAccessibleDuration(0.5, false);
      expect(result).toBe(0.5);
    });

    it('should return 0 when reduced motion is true', () => {
      const result = getAccessibleDuration(0.5, true);
      expect(result).toBe(0);
    });
  });

  describe('getAccessibleStagger', () => {
    it('should return original stagger delay when reduced motion is false', () => {
      const result = getAccessibleStagger(0.1, false);
      expect(result).toBe(0.1);
    });

    it('should return 0 when reduced motion is true', () => {
      const result = getAccessibleStagger(0.1, true);
      expect(result).toBe(0);
    });
  });

  describe('getAccessibleAnimationConfig', () => {
    it('should return complete config when reduced motion is false', () => {
      const config = {
        variants: { initial: { opacity: 0 }, animate: { opacity: 1 } },
        transition: { duration: 0.3 },
        hover: { scale: 1.05 },
        tap: { scale: 0.95 },
      };
      
      const result = getAccessibleAnimationConfig(config, false);
      
      expect(result.variants).toEqual(config.variants);
      expect(result.transition).toEqual(config.transition);
      expect(result.whileHover).toEqual(config.hover);
      expect(result.whileTap).toEqual(config.tap);
    });

    it('should return reduced config when reduced motion is true', () => {
      const config = {
        variants: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } },
        transition: { duration: 0.3, type: 'spring' },
        hover: { scale: 1.05 },
        tap: { scale: 0.95 },
      };
      
      const result = getAccessibleAnimationConfig(config, true);
      
      expect(result.variants.initial.y).toBe(0);
      expect(result.variants.animate.y).toBe(0);
      expect(result.transition.duration).toBe(0);
      expect(result.whileHover).toEqual({});
      expect(result.whileTap).toEqual({});
    });

    it('should handle undefined config properties', () => {
      const config = {
        variants: { initial: { opacity: 0 }, animate: { opacity: 1 } },
      };
      
      const result = getAccessibleAnimationConfig(config, false);
      
      expect(result.variants).toBeDefined();
      expect(result.transition).toBeUndefined();
      expect(result.whileHover).toBeUndefined();
      expect(result.whileTap).toBeUndefined();
    });
  });
});
