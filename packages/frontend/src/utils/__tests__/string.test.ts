import { describe, it, expect } from 'vitest';
import { capitalize, truncate, formatDate } from '../string';

describe('String Utilities', () => {
  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    it('should handle already capitalized strings', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    it('should handle empty strings', () => {
      expect(capitalize('')).toBe('');
    });

    it('should handle single character', () => {
      expect(capitalize('a')).toBe('A');
    });
  });

  describe('truncate', () => {
    it('should truncate long strings', () => {
      expect(truncate('Hello World', 5)).toBe('Hello...');
    });

    it('should not truncate short strings', () => {
      expect(truncate('Hi', 5)).toBe('Hi');
    });

    it('should truncate at exact length', () => {
      expect(truncate('Hello', 5)).toBe('Hello');
    });

    it('should handle edge cases', () => {
      expect(truncate('Hello World', 0)).toBe('...');
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date(2023, 0, 15);
      const result = formatDate(date);
      expect(result).toContain('January');
      expect(result).toContain('15');
      expect(result).toContain('2023');
    });

    it('should handle different dates', () => {
      const date = new Date(2024, 11, 25);
      const result = formatDate(date);
      expect(result).toContain('December');
      expect(result).toContain('25');
    });
  });
});
