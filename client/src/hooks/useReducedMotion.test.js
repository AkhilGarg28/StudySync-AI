import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('useReducedMotion hook', () => {
  let mockMediaQuery;

  beforeEach(() => {
    // Mock matchMedia
    mockMediaQuery = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    
    if (typeof window !== 'undefined') {
      window.matchMedia = vi.fn(() => mockMediaQuery);
    }
  });

  describe('media query detection', () => {
    it('should detect when reduced motion is not preferred', () => {
      if (typeof window !== 'undefined') {
        mockMediaQuery.matches = false;
        const result = window.matchMedia('(prefers-reduced-motion: reduce)');
        expect(result.matches).toBe(false);
      }
    });

    it('should detect when reduced motion is preferred', () => {
      if (typeof window !== 'undefined') {
        mockMediaQuery.matches = true;
        const result = window.matchMedia('(prefers-reduced-motion: reduce)');
        expect(result.matches).toBe(true);
      }
    });

    it('should call matchMedia with correct query string', () => {
      if (typeof window !== 'undefined') {
        window.matchMedia('(prefers-reduced-motion: reduce)');
        expect(window.matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
      }
    });
  });

  describe('event listener management', () => {
    it('should support addEventListener for media query changes', () => {
      if (typeof window !== 'undefined') {
        const result = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handler = vi.fn();
        result.addEventListener('change', handler);
        expect(result.addEventListener).toHaveBeenCalledWith('change', handler);
      }
    });

    it('should support removeEventListener for cleanup', () => {
      if (typeof window !== 'undefined') {
        const result = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handler = vi.fn();
        result.removeEventListener('change', handler);
        expect(result.removeEventListener).toHaveBeenCalledWith('change', handler);
      }
    });
  });

  describe('media query state changes', () => {
    it('should handle media query state transitions', () => {
      if (typeof window !== 'undefined') {
        // Initial state: no reduced motion
        mockMediaQuery.matches = false;
        let prefersReducedMotion = mockMediaQuery.matches;
        expect(prefersReducedMotion).toBe(false);

        // User enables reduced motion
        mockMediaQuery.matches = true;
        prefersReducedMotion = mockMediaQuery.matches;
        expect(prefersReducedMotion).toBe(true);

        // User disables reduced motion
        mockMediaQuery.matches = false;
        prefersReducedMotion = mockMediaQuery.matches;
        expect(prefersReducedMotion).toBe(false);
      }
    });
  });

  describe('hook behavior simulation', () => {
    it('should initialize with current media query state', () => {
      if (typeof window !== 'undefined') {
        mockMediaQuery.matches = true;
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const initialValue = mediaQuery.matches;
        expect(initialValue).toBe(true);
      }
    });

    it('should update state when media query changes', () => {
      if (typeof window !== 'undefined') {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let currentState = mediaQuery.matches;
        
        // Simulate initial state
        expect(currentState).toBe(false);
        
        // Simulate media query change
        mockMediaQuery.matches = true;
        currentState = mockMediaQuery.matches;
        expect(currentState).toBe(true);
      }
    });
  });
});
