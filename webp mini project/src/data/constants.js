/**
 * constants.js
 * Status config, issue types, color mapping, and map settings.
 */

export const STATUSES = [
  { key: 'Not Seen',       color: '#EF4444', bg: 'rgba(239,68,68,0.12)',  emoji: '🔴', label: 'Not Seen — Just reported' },
  { key: 'Under Review',   color: '#F97316', bg: 'rgba(249,115,22,0.12)', emoji: '🟠', label: 'Under Review — Govt. acknowledged' },
  { key: 'Work Allocated', color: '#EAB308', bg: 'rgba(234,179,8,0.12)',  emoji: '🟡', label: 'Work Allocated — Contractor assigned' },
  { key: 'Work Done',      color: '#22C55E', bg: 'rgba(34,197,94,0.12)',  emoji: '🟢', label: 'Work Done — Issue resolved' },
];

export const STATUS_COLORS = {
  'Not Seen':       '#EF4444',
  'Under Review':   '#F97316',
  'Work Allocated': '#EAB308',
  'Work Done':      '#22C55E',
};

export const ISSUE_TYPES = [
  'Pothole',
  'Damaged Road',
  'Waterlogging',
  'Broken Divider',
  'Missing Signage',
  'Other',
];

export const STORAGE_KEY = 'roadseva-issues';
export const THEME_KEY = 'roadseva-theme';
export const ADMIN_KEY = 'roadseva-admin';
export const ADMIN_PASSWORD = 'admin123';

// India map settings
export const INDIA_CENTER = [22.5, 82.0];
export const INDIA_ZOOM = 5;
