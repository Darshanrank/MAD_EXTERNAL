/**
 * UUID Utilities
 * Generate unique identifiers for offline-first operations
 */

import uuid from 'react-native-uuid';

export const uuidUtils = {
  /**
   * Generate a v4 UUID
   * @returns {string}
   */
  generate: () => {
    return uuid.v4();
  },

  /**
   * Generate multiple UUIDs
   * @param {number} count
   * @returns {string[]}
   */
  generateMultiple: (count) => {
    return Array.from({ length: count }, () => uuid.v4());
  },

  /**
   * Validate UUID format
   * @param {string} id
   * @returns {boolean}
   */
  isValid: (id) => {
    if (!id) return false;
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(id);
  },
};

export default uuidUtils;
