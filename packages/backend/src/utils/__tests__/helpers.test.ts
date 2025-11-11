import { formatUserResponse, validateEmail, calculateTotal } from '../helpers';

describe('Helper Functions', () => {
  describe('formatUserResponse', () => {
    it('should trim whitespace and lowercase email', () => {
      const result = formatUserResponse('  John Doe  ', '  JOHN@EXAMPLE.COM  ');
      expect(result).toEqual({
        name: 'John Doe',
        email: 'john@example.com',
      });
    });

    it('should handle normal input', () => {
      const result = formatUserResponse('Jane Smith', 'jane@example.com');
      expect(result).toEqual({
        name: 'Jane Smith',
        email: 'jane@example.com',
      });
    });
  });

  describe('validateEmail', () => {
    it('should validate correct email addresses', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name+tag@example.co.uk')).toBe(true);
    });

    it('should reject invalid email addresses', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('invalid@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
    });
  });

  describe('calculateTotal', () => {
    it('should sum array of numbers', () => {
      expect(calculateTotal([1, 2, 3, 4, 5])).toBe(15);
    });

    it('should return 0 for empty array', () => {
      expect(calculateTotal([])).toBe(0);
    });

    it('should handle negative numbers', () => {
      expect(calculateTotal([10, -5, 3])).toBe(8);
    });
  });
});
