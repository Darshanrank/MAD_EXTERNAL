/**
 * String Formatters and Utilities
 */

export const formatters = {
  /**
   * Capitalize first letter
   * @param {string} str
   * @returns {string}
   */
  capitalize: (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  /**
   * Truncate string to specified length
   * @param {string} str
   * @param {number} length
   * @param {string} suffix
   * @returns {string}
   */
  truncate: (str, length = 50, suffix = '...') => {
    if (!str || str.length <= length) return str;
    return str.substring(0, length) + suffix;
  },

  /**
   * Format phone number
   * @param {string} phone
   * @returns {string}
   */
  formatPhone: (phone) => {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return phone;
  },

  /**
   * Format currency
   * @param {number} amount
   * @param {string} currency
   * @returns {string}
   */
  formatCurrency: (amount, currency = 'USD') => {
    if (typeof amount !== 'number') return '';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  },

  /**
   * Format percentage
   * @param {number} value
   * @param {number} decimals
   * @returns {string}
   */
  formatPercentage: (value, decimals = 1) => {
    if (typeof value !== 'number') return '';
    return `${(value * 100).toFixed(decimals)}%`;
  },

  /**
   * Remove special characters
   * @param {string} str
   * @returns {string}
   */
  sanitize: (str) => {
    if (!str) return '';
    return str.replace(/[^\w\s-]/gi, '');
  },

  /**
   * Convert to kebab-case
   * @param {string} str
   * @returns {string}
   */
  toKebabCase: (str) => {
    if (!str) return '';
    return str
      .replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2')
      .toLowerCase();
  },

  /**
   * Convert to snake_case
   * @param {string} str
   * @returns {string}
   */
  toSnakeCase: (str) => {
    if (!str) return '';
    return str
      .replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1_$2')
      .toLowerCase();
  },
};

export default formatters;
