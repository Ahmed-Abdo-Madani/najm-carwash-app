/**
 * Constants - Application-wide constants
 */

// Storage keys
export const STORAGE_KEYS = {
  LANGUAGE: 'language',
  BOOKINGS: 'bookings',
  USER: 'user',
  THEME: 'theme',
};

// Service types
export const SERVICE_TYPES = {
  STANDARD: 'standard',
  PREMIUM: 'premium',
  DELUXE: 'deluxe',
};

// Booking status
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'inProgress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Pricing (SAR)
export const PRICES = {
  [SERVICE_TYPES.STANDARD]: 50,
  [SERVICE_TYPES.PREMIUM]: 80,
  [SERVICE_TYPES.DELUXE]: 120,
};

// Service duration (minutes)
export const SERVICE_DURATION = {
  [SERVICE_TYPES.STANDARD]: 30,
  [SERVICE_TYPES.PREMIUM]: 60,
  [SERVICE_TYPES.DELUXE]: 90,
};

// Languages
export const LANGUAGES = {
  AR: 'ar',
  EN: 'en',
};

// Directions
export const DIRECTIONS = {
  RTL: 'rtl',
  LTR: 'ltr',
};

// Routes
export const ROUTES = {
  HOME: '/',
  BOOKING: '/booking',
  BOOKING_CONFIRM: '/booking/confirm',
  MY_BOOKINGS: '/my-bookings',
  PROFILE: '/profile',
  NOT_FOUND: '*',
};

// Time slots
export const TIME_SLOTS = {
  START_HOUR: 8, // 8 AM
  END_HOUR: 20, // 8 PM
  INTERVAL: 60, // 1 hour
};

// Validation patterns
export const VALIDATION_PATTERNS = {
  SAUDI_PHONE: /^(05|۰۵)[0-9۰-۹]{8}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ARABIC: /[\u0600-\u06FF]/,
  ENGLISH: /^[a-zA-Z0-9\s\-.,!?']+$/,
};

// API URLs (for future backend integration)
export const API_URLS = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  BOOKINGS: '/api/bookings',
  PROVIDERS: '/api/providers',
  SLOTS: '/api/slots',
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'networkError',
  VALIDATION_ERROR: 'validationError',
  NOT_FOUND: 'notFound',
  UNAUTHORIZED: 'unauthorized',
  GENERIC: 'generic',
};

// Toast durations (milliseconds)
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 4000,
  LONG: 6000,
};

// Animation durations (milliseconds)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Breakpoints (pixels)
export const BREAKPOINTS = {
  MOBILE_S: 320,
  MOBILE_M: 375,
  MOBILE_L: 428,
  TABLET: 768,
  DESKTOP: 1024,
};

// Touch target minimum size (pixels)
export const TOUCH_TARGET_SIZE = 44;

// Default values
export const DEFAULTS = {
  LANGUAGE: LANGUAGES.AR,
  DIRECTION: DIRECTIONS.RTL,
  CITY_ID: 1, // Riyadh
};

export default {
  STORAGE_KEYS,
  SERVICE_TYPES,
  BOOKING_STATUS,
  PRICES,
  SERVICE_DURATION,
  LANGUAGES,
  DIRECTIONS,
  ROUTES,
  TIME_SLOTS,
  VALIDATION_PATTERNS,
  API_URLS,
  ERROR_MESSAGES,
  TOAST_DURATION,
  ANIMATION_DURATION,
  BREAKPOINTS,
  TOUCH_TARGET_SIZE,
  DEFAULTS,
};
