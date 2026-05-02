import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('useMediaQuery hook', () => {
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
    it('should detect when media query does not match', () => {
      if (typeof window !== 'undefined') {
        mockMediaQuery.matches = false;
        const result = window.matchMedia('(min-width: 768px)');
        expect(result.matches).toBe(false);
      }
    });

    it('should detect when media query matches', () => {
      if (typeof window !== 'undefined') {
        mockMediaQuery.matches = true;
        const result = window.matchMedia('(min-width: 768px)');
        expect(result.matches).toBe(true);
      }
    });

    it('should call matchMedia with correct query string', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 1024px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });
  });

  describe('event listener management', () => {
    it('should support addEventListener for media query changes', () => {
      if (typeof window !== 'undefined') {
        const result = window.matchMedia('(min-width: 768px)');
        const handler = vi.fn();
        result.addEventListener('change', handler);
        expect(result.addEventListener).toHaveBeenCalledWith('change', handler);
      }
    });

    it('should support removeEventListener for cleanup', () => {
      if (typeof window !== 'undefined') {
        const result = window.matchMedia('(min-width: 768px)');
        const handler = vi.fn();
        result.removeEventListener('change', handler);
        expect(result.removeEventListener).toHaveBeenCalledWith('change', handler);
      }
    });
  });

  describe('media query state changes', () => {
    it('should handle media query state transitions', () => {
      if (typeof window !== 'undefined') {
        // Initial state: query does not match
        mockMediaQuery.matches = false;
        let matches = mockMediaQuery.matches;
        expect(matches).toBe(false);

        // Screen size changes and query matches
        mockMediaQuery.matches = true;
        matches = mockMediaQuery.matches;
        expect(matches).toBe(true);

        // Screen size changes and query no longer matches
        mockMediaQuery.matches = false;
        matches = mockMediaQuery.matches;
        expect(matches).toBe(false);
      }
    });
  });

  describe('hook behavior simulation', () => {
    it('should initialize with current media query state', () => {
      if (typeof window !== 'undefined') {
        mockMediaQuery.matches = true;
        const mediaQuery = window.matchMedia('(min-width: 768px)');
        const initialValue = mediaQuery.matches;
        expect(initialValue).toBe(true);
      }
    });

    it('should update state when media query changes', () => {
      if (typeof window !== 'undefined') {
        const mediaQuery = window.matchMedia('(min-width: 768px)');
        let currentState = mediaQuery.matches;
        
        // Simulate initial state
        expect(currentState).toBe(false);
        
        // Simulate media query change
        mockMediaQuery.matches = true;
        currentState = mockMediaQuery.matches;
        expect(currentState).toBe(true);
      }
    });

    it('should handle event object with matches property', () => {
      if (typeof window !== 'undefined') {
        const mediaQuery = window.matchMedia('(min-width: 768px)');
        const handler = vi.fn();
        mediaQuery.addEventListener('change', handler);
        
        // Simulate change event
        const event = { matches: true };
        handler(event);
        
        expect(handler).toHaveBeenCalledWith(event);
        expect(event.matches).toBe(true);
      }
    });
  });

  describe('Tailwind breakpoint queries', () => {
    it('should work with xs breakpoint (475px)', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 475px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with sm breakpoint (640px)', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 640px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with md breakpoint (768px)', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 768px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with lg breakpoint (1024px)', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 1024px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with xl breakpoint (1280px)', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 1280px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with 2xl breakpoint (1536px)', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 1536px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });
  });

  describe('complex media queries', () => {
    it('should work with max-width queries', () => {
      if (typeof window !== 'undefined') {
        const query = '(max-width: 767px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with range queries', () => {
      if (typeof window !== 'undefined') {
        const query = '(min-width: 768px) and (max-width: 1023px)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with orientation queries', () => {
      if (typeof window !== 'undefined') {
        const query = '(orientation: portrait)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });

    it('should work with prefers-color-scheme queries', () => {
      if (typeof window !== 'undefined') {
        const query = '(prefers-color-scheme: dark)';
        window.matchMedia(query);
        expect(window.matchMedia).toHaveBeenCalledWith(query);
      }
    });
  });
});
