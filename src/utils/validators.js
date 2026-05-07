/**
 * Validation Helpers
 * General purpose validation functions
 */

export const validators = {
  /**
   * Validate email
   * @param {string} email
   * @returns {boolean}
   */
  isEmail: (email) => {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate URL
   * @param {string} url
   * @returns {boolean}
   */
  isURL: (url) => {
    if (!url) return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validate phone number (basic)
   * @param {string} phone
   * @returns {boolean}
   */
  isPhone: (phone) => {
    if (!phone) return false;
    const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
    return phoneRegex.test(phone);
  },

  /**
   * Validate date
   * @param {Date|string} date
   * @returns {boolean}
   */
  isDate: (date) => {
    if (!date) return false;
    const d = typeof date === 'string' ? new Date(date) : date;
    return d instanceof Date && !isNaN(d);
  },

  /**
   * Check if string is empty
   * @param {string} str
   * @returns {boolean}
   */
  isEmpty: (str) => {
    return !str || str.trim().length === 0;
  },

  /**
   * Check minimum length
   * @param {string} str
   * @param {number} minLength
   * @returns {boolean}
   */
  minLength: (str, minLength) => {
    if (!str) return false;
    return str.length >= minLength;
  },

  /**
   * Check maximum length
   * @param {string} str
   * @param {number} maxLength
   * @returns {boolean}
   */
  maxLength: (str, maxLength) => {
    if (!str) return true;
    return str.length <= maxLength;
  },

  /**
   * Check if string matches pattern
   * @param {string} str
   * @param {RegExp} pattern
   * @returns {boolean}
   */
  matches: (str, pattern) => {
    if (!str) return false;
    return pattern.test(str);
  },

  /**
   * Validate that at least one field is not empty
   * @param {...any} fields
   * @returns {boolean}
   */
  atLeastOne: (...fields) => {
    return fields.some(field => !validators.isEmpty(String(field)));
  },
};

export default validators;
