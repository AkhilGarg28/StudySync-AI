import { describe, it, expect } from 'vitest';
import { cn } from './cn.js';

describe('cn utility', () => {
  describe('basic class merging', () => {
    it('should merge multiple string arguments', () => {
      expect(cn('foo', 'bar')).toBe('foo bar');
    });

    it('should handle empty strings', () => {
      expect(cn('', 'foo', '', 'bar')).toBe('foo bar');
    });

    it('should handle undefined and null', () => {
      expect(cn('foo', undefined, 'bar', null)).toBe('foo bar');
    });

    it('should handle single string with spaces', () => {
      expect(cn('foo bar baz')).toBe('foo bar baz');
    });
  });

  describe('conditional classes', () => {
    it('should handle boolean conditions', () => {
      expect(cn('foo', true && 'bar', false && 'baz')).toBe('foo bar');
    });

    it('should handle object with boolean values', () => {
      expect(cn({ foo: true, bar: false, baz: true })).toBe('foo baz');
    });

    it('should handle mixed objects and strings', () => {
      expect(cn('base', { active: true, disabled: false })).toBe('base active');
    });
  });

  describe('array handling', () => {
    it('should flatten arrays', () => {
      expect(cn(['foo', 'bar'], 'baz')).toBe('foo bar baz');
    });

    it('should handle nested arrays', () => {
      expect(cn(['foo', ['bar', 'baz']])).toBe('foo bar baz');
    });

    it('should handle arrays with conditionals', () => {
      expect(cn(['foo', true && 'bar', false && 'baz'])).toBe('foo bar');
    });
  });

  describe('Tailwind conflict resolution - spacing', () => {
    it('should resolve padding conflicts', () => {
      expect(cn('p-2', 'p-4')).toBe('p-4');
    });

    it('should resolve padding-x conflicts', () => {
      expect(cn('px-2', 'px-4')).toBe('px-4');
    });

    it('should resolve padding-y conflicts', () => {
      expect(cn('py-2', 'py-4')).toBe('py-4');
    });

    it('should keep different padding directions', () => {
      const result = cn('px-2', 'py-4');
      expect(result).toContain('px-2');
      expect(result).toContain('py-4');
    });

    it('should resolve margin conflicts', () => {
      expect(cn('m-2', 'm-4')).toBe('m-4');
    });

    it('should resolve specific padding sides', () => {
      expect(cn('pt-2', 'pt-4')).toBe('pt-4');
      expect(cn('pr-2', 'pr-4')).toBe('pr-4');
      expect(cn('pb-2', 'pb-4')).toBe('pb-4');
      expect(cn('pl-2', 'pl-4')).toBe('pl-4');
    });
  });

  describe('Tailwind conflict resolution - sizing', () => {
    it('should resolve width conflicts', () => {
      expect(cn('w-full', 'w-1/2')).toBe('w-1/2');
    });

    it('should resolve height conflicts', () => {
      expect(cn('h-10', 'h-20')).toBe('h-20');
    });

    it('should resolve max-width conflicts', () => {
      expect(cn('max-w-sm', 'max-w-lg')).toBe('max-w-lg');
    });
  });

  describe('Tailwind conflict resolution - typography', () => {
    it('should resolve text size conflicts', () => {
      expect(cn('text-sm', 'text-lg')).toBe('text-lg');
    });

    it('should resolve text color conflicts', () => {
      expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
    });

    it('should keep text size and color separate', () => {
      const result = cn('text-sm', 'text-red-500');
      expect(result).toContain('text-sm');
      expect(result).toContain('text-red-500');
    });

    it('should resolve font weight conflicts', () => {
      expect(cn('font-normal', 'font-bold')).toBe('font-bold');
    });
  });

  describe('Tailwind conflict resolution - colors', () => {
    it('should resolve background color conflicts', () => {
      expect(cn('bg-red-500', 'bg-blue-500')).toBe('bg-blue-500');
    });

    it('should resolve border color conflicts', () => {
      expect(cn('border-red-500', 'border-blue-500')).toBe('border-blue-500');
    });

    it('should keep border width and color separate', () => {
      const result = cn('border-2', 'border-red-500');
      expect(result).toContain('border-2');
      expect(result).toContain('border-red-500');
    });
  });

  describe('Tailwind conflict resolution - layout', () => {
    it('should resolve display conflicts', () => {
      expect(cn('block', 'flex')).toBe('flex');
      expect(cn('hidden', 'block')).toBe('block');
    });

    it('should resolve position conflicts', () => {
      expect(cn('relative', 'absolute')).toBe('absolute');
    });

    it('should resolve flex direction conflicts', () => {
      expect(cn('flex-row', 'flex-col')).toBe('flex-col');
    });

    it('should resolve justify-content conflicts', () => {
      expect(cn('justify-start', 'justify-center')).toBe('justify-center');
    });

    it('should resolve align-items conflicts', () => {
      expect(cn('items-start', 'items-center')).toBe('items-center');
    });
  });

  describe('Tailwind conflict resolution - borders', () => {
    it('should resolve border radius conflicts', () => {
      expect(cn('rounded', 'rounded-lg')).toBe('rounded-lg');
    });

    it('should resolve shadow conflicts', () => {
      expect(cn('shadow', 'shadow-lg')).toBe('shadow-lg');
    });
  });

  describe('complex real-world scenarios', () => {
    it('should handle button variant override', () => {
      const base = 'px-4 py-2 rounded font-medium';
      const primary = 'bg-blue-500 text-white';
      const secondary = 'bg-gray-200 text-gray-800';
      
      expect(cn(base, primary, secondary)).toContain('bg-gray-200');
      expect(cn(base, primary, secondary)).toContain('text-gray-800');
      expect(cn(base, primary, secondary)).toContain('px-4');
    });

    it('should handle conditional styling with conflicts', () => {
      const isActive = true;
      const result = cn(
        'p-2 bg-white',
        isActive && 'p-4 bg-blue-500'
      );
      
      expect(result).toContain('p-4');
      expect(result).toContain('bg-blue-500');
      expect(result).not.toContain('p-2');
      expect(result).not.toContain('bg-white');
    });

    it('should handle component composition', () => {
      const cardBase = 'rounded-lg shadow p-4 bg-white';
      const cardHover = 'shadow-xl p-6';
      
      const result = cn(cardBase, cardHover);
      expect(result).toContain('rounded-lg');
      expect(result).toContain('shadow-xl');
      expect(result).toContain('p-6');
      expect(result).toContain('bg-white');
    });

    it('should preserve non-conflicting classes', () => {
      const result = cn(
        'flex items-center justify-between',
        'p-4',
        'bg-blue-500 text-white',
        'rounded-lg shadow-md',
        'hover:bg-blue-600'
      );
      
      expect(result).toContain('flex');
      expect(result).toContain('items-center');
      expect(result).toContain('justify-between');
      expect(result).toContain('p-4');
      expect(result).toContain('bg-blue-500');
      expect(result).toContain('text-white');
      expect(result).toContain('rounded-lg');
      expect(result).toContain('shadow-md');
      expect(result).toContain('hover:bg-blue-600');
    });
  });

  describe('edge cases', () => {
    it('should handle no arguments', () => {
      expect(cn()).toBe('');
    });

    it('should handle only falsy values', () => {
      expect(cn(false, null, undefined, '')).toBe('');
    });

    it('should deduplicate identical classes', () => {
      expect(cn('foo', 'foo')).toBe('foo');
    });

    it('should handle very long class strings', () => {
      const longString = 'a b c d e f g h i j k l m n o p q r s t u v w x y z';
      expect(cn(longString)).toBe(longString);
    });
  });
});
