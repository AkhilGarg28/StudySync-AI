import { describe, it, expect } from 'vitest';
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

describe('animations', () => {
  describe('Page Transitions', () => {
    it('should export pageVariants with initial, animate, and exit states', () => {
      expect(pageVariants).toHaveProperty('initial');
      expect(pageVariants).toHaveProperty('animate');
      expect(pageVariants).toHaveProperty('exit');
      expect(pageVariants.initial).toEqual({ opacity: 0, y: 20 });
      expect(pageVariants.animate).toEqual({ opacity: 1, y: 0 });
      expect(pageVariants.exit).toEqual({ opacity: 0, y: -20 });
    });

    it('should export pageTransition with spring configuration', () => {
      expect(pageTransition).toEqual({
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    });
  });

  describe('Stagger Animations', () => {
    it('should export containerVariants with stagger configuration', () => {
      expect(containerVariants).toHaveProperty('hidden');
      expect(containerVariants).toHaveProperty('visible');
      expect(containerVariants.visible.transition).toHaveProperty('staggerChildren', 0.1);
    });

    it('should export itemVariants for list items', () => {
      expect(itemVariants).toHaveProperty('hidden');
      expect(itemVariants).toHaveProperty('visible');
      expect(itemVariants.hidden).toEqual({ opacity: 0, y: 20 });
      expect(itemVariants.visible).toEqual({ opacity: 1, y: 0 });
    });
  });

  describe('Modal Animations', () => {
    it('should export modalBackdropVariants', () => {
      expect(modalBackdropVariants).toHaveProperty('hidden');
      expect(modalBackdropVariants).toHaveProperty('visible');
      expect(modalBackdropVariants.hidden).toEqual({ opacity: 0 });
      expect(modalBackdropVariants.visible).toEqual({ opacity: 1 });
    });

    it('should export modalContentVariants with spring physics', () => {
      expect(modalContentVariants).toHaveProperty('hidden');
      expect(modalContentVariants).toHaveProperty('visible');
      expect(modalContentVariants.hidden).toEqual({ scale: 0.95, opacity: 0 });
      expect(modalContentVariants.visible.scale).toBe(1);
      expect(modalContentVariants.visible.opacity).toBe(1);
      expect(modalContentVariants.visible.transition.type).toBe('spring');
    });
  });

  describe('Hover Animations', () => {
    it('should export hoverScale with spring transition', () => {
      expect(hoverScale).toHaveProperty('scale', 1.02);
      expect(hoverScale.transition).toEqual({ type: 'spring', stiffness: 400 });
    });

    it('should export hoverLift with spring transition', () => {
      expect(hoverLift).toHaveProperty('y', -4);
      expect(hoverLift.transition).toEqual({ type: 'spring', stiffness: 400 });
    });
  });

  describe('Tap Animations', () => {
    it('should export tapScale', () => {
      expect(tapScale).toEqual({ scale: 0.98 });
    });
  });

  describe('Scroll Animations', () => {
    it('should export fadeInUp with viewport configuration', () => {
      expect(fadeInUp).toHaveProperty('initial');
      expect(fadeInUp).toHaveProperty('whileInView');
      expect(fadeInUp).toHaveProperty('viewport');
      expect(fadeInUp.initial).toEqual({ opacity: 0, y: 40 });
      expect(fadeInUp.whileInView).toEqual({ opacity: 1, y: 0 });
      expect(fadeInUp.viewport).toEqual({ once: true, margin: '-50px' });
    });

    it('should export fadeInLeft with viewport configuration', () => {
      expect(fadeInLeft).toHaveProperty('initial');
      expect(fadeInLeft).toHaveProperty('whileInView');
      expect(fadeInLeft.initial).toEqual({ opacity: 0, x: -40 });
      expect(fadeInLeft.whileInView).toEqual({ opacity: 1, x: 0 });
    });

    it('should export fadeInRight with viewport configuration', () => {
      expect(fadeInRight).toHaveProperty('initial');
      expect(fadeInRight).toHaveProperty('whileInView');
      expect(fadeInRight.initial).toEqual({ opacity: 0, x: 40 });
      expect(fadeInRight.whileInView).toEqual({ opacity: 1, x: 0 });
    });

    it('should export scaleIn with viewport configuration', () => {
      expect(scaleIn).toHaveProperty('initial');
      expect(scaleIn).toHaveProperty('whileInView');
      expect(scaleIn.initial).toEqual({ opacity: 0, scale: 0.9 });
      expect(scaleIn.whileInView).toEqual({ opacity: 1, scale: 1 });
    });
  });
});
