/**
 * Date, Timestamp, and Media Duration Formatting Utilities
 */

/**
 * Convert Firestore Timestamp, Date, or ISO string to JS Date safely
 */
export const toDate = (value) => {
  if (!value) return null;
  if (typeof value?.toDate === 'function') {
    return value.toDate();
  }
  if (value?.seconds) {
    return new Date(value.seconds * 1000);
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

/**
 * Format date & time neatly (e.g., "18 Nov 2026, 11:30 AM")
 */
export const formatDateTime = (value) => {
  const date = toDate(value);
  if (!date) return 'Just now';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
};

/**
 * Format short date (e.g., "18 Nov 2026")
 */
export const formatDate = (value) => {
  const date = toDate(value);
  if (!date) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

/**
 * Format video duration in seconds to MM:SS
 */
export const formatDuration = (seconds) => {
  if (seconds === undefined || seconds === null || seconds === '') return '';
  if (typeof seconds === 'string' && seconds.includes(':')) return seconds;
  const totalSec = Math.max(0, Math.round(Number(seconds)));
  if (Number.isNaN(totalSec)) return '';
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
