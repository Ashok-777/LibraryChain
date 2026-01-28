export const APP_NAME = 'LibraryChain';

export const USER_ROLES = {
  ORGANIZATION: 'organization',
  ADMIN: 'admin',
  USER: 'user',
} as const;

export const BOOK_CATEGORIES = [
  'Fiction',
  'Non-Fiction',
  'Science',
  'Technology',
  'History',
  'Biography',
  'Literature',
  'Philosophy',
  'Arts',
  'Mathematics',
  'Engineering',
  'Medicine',
  'Law',
  'Business',
  'Psychology',
] as const;

export const TRANSACTION_TYPES = {
  ISSUE: 'issue',
  RETURN: 'return',
  RENEW: 'renew',
} as const;

export const TRANSACTION_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  OVERDUE: 'overdue',
} as const;

export const FINE_PER_DAY = 5; // Currency units per day

export const MAX_BOOKS_PER_USER = 5;
export const DEFAULT_ISSUE_DAYS = 14;
export const MAX_RENEWALS = 2;

export const BLOCKCHAIN_EXPLORER_URL = '#'; // Mock blockchain explorer
