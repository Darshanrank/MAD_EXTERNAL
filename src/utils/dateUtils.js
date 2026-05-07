/**
 * Date Utilities
 * Helper functions for date manipulation and formatting
 */

export const dateUtils = {
  /**
   * Format date to display string
   * @param {Date|string} date
   * @returns {string} Formatted date
   */
  formatDate: (date) => {
    if (!date) return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  },

  /**
   * Format date with time
   * @param {Date|string} date
   * @returns {string} Formatted date and time
   */
  formatDateTime: (date) => {
    if (!date) return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  /**
   * Get relative time (e.g., "2 days ago")
   * @param {Date|string} date
   * @returns {string} Relative time
   */
  getRelativeTime: (date) => {
    if (!date) return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diff = now - d;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    if (weeks < 4) return `${weeks}w ago`;
    if (months < 12) return `${months}mo ago`;
    return `${Math.floor(months / 12)}y ago`;
  },

  /**
   * Check if date is today
   * @param {Date|string} date
   * @returns {boolean}
   */
  isToday: (date) => {
    if (!date) return false;
    const d = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();
    return (
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear()
    );
  },

  /**
   * Check if date is in the past
   * @param {Date|string} date
   * @returns {boolean}
   */
  isPast: (date) => {
    if (!date) return false;
    const d = typeof date === 'string' ? new Date(date) : date;
    return d < new Date();
  },

  /**
   * Check if date is in the future
   * @param {Date|string} date
   * @returns {boolean}
   */
  isFuture: (date) => {
    if (!date) return false;
    const d = typeof date === 'string' ? new Date(date) : date;
    return d > new Date();
  },

  /**
   * Add days to date
   * @param {Date|string} date
   * @param {number} days
   * @returns {Date}
   */
  addDays: (date, days) => {
    const d = typeof date === 'string' ? new Date(date) : new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  },

  /**
   * Get ISO string for storage
   * @param {Date|string} date
   * @returns {string}
   */
  toISOString: (date) => {
    if (!date) return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toISOString();
  },

  /**
   * Get today's date as ISO string
   * @returns {string}
   */
  getTodayISO: () => {
    return new Date().toISOString().split('T')[0];
  },
};

export default dateUtils;
