/**
 * Date utilities - Date formatting and manipulation
 */

import { format, addDays, startOfDay, isToday, isTomorrow, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

/**
 * Get locale object for date-fns
 * @param {string} lang - Language code ('ar' or 'en')
 * @returns {Object} date-fns locale
 */
export const getLocale = (lang) => {
  return lang === 'ar' ? ar : enUS;
};

/**
 * Format date to display format
 * @param {Date|string} date - Date to format
 * @param {string} formatString - Format string (date-fns format)
 * @param {string} lang - Language code
 * @returns {string} Formatted date
 */
export const formatDate = (date, formatString = 'PP', lang = 'ar') => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatString, { locale: getLocale(lang) });
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Format date for display in booking cards
 * @param {Date|string} date - Date to format
 * @param {string} lang - Language code
 * @returns {string} Formatted date (e.g., "Today", "Tomorrow", or full date)
 */
export const formatBookingDate = (date, lang = 'ar') => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    
    if (isToday(dateObj)) {
      return lang === 'ar' ? 'اليوم' : 'Today';
    }
    
    if (isTomorrow(dateObj)) {
      return lang === 'ar' ? 'غداً' : 'Tomorrow';
    }
    
    return formatDate(dateObj, 'PPP', lang);
  } catch (error) {
    console.error('Error formatting booking date:', error);
    return '';
  }
};

/**
 * Format time for display
 * @param {string} time - Time string (HH:mm format)
 * @param {string} lang - Language code
 * @returns {string} Formatted time
 */
export const formatTime = (time, lang = 'ar') => {
  if (!time) return '';
  
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const period = hour >= 12 ? (lang === 'ar' ? 'م' : 'PM') : (lang === 'ar' ? 'ص' : 'AM');
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  
  return `${displayHour}:${minutes} ${period}`;
};

/**
 * Generate array of dates for date picker
 * @param {number} days - Number of days to generate
 * @returns {Array} Array of date objects
 */
export const generateDateOptions = (days = 14) => {
  const dates = [];
  const today = startOfDay(new Date());
  
  for (let i = 0; i < days; i++) {
    dates.push(addDays(today, i));
  }
  
  return dates;
};

/**
 * Generate time slots for a day
 * @param {number} startHour - Start hour (24-hour format)
 * @param {number} endHour - End hour (24-hour format)
 * @param {number} interval - Interval in minutes
 * @returns {Array} Array of time slot strings
 */
export const generateTimeSlots = (startHour = 8, endHour = 20, interval = 60) => {
  const slots = [];
  
  for (let hour = startHour; hour < endHour; hour += Math.floor(interval / 60)) {
    const time = `${hour.toString().padStart(2, '0')}:00`;
    slots.push(time);
  }
  
  return slots;
};

/**
 * Check if date is in the past
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if date is in the past
 */
export const isPastDate = (date) => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    const now = startOfDay(new Date());
    return dateObj < now;
  } catch (error) {
    console.error('Error checking past date:', error);
    return false;
  }
};

/**
 * Get date string for API (ISO format)
 * @param {Date} date - Date object
 * @returns {string} ISO date string
 */
export const toISODate = (date) => {
  try {
    return date.toISOString();
  } catch (error) {
    console.error('Error converting to ISO date:', error);
    return '';
  }
};

/**
 * Parse date from ISO string
 * @param {string} isoString - ISO date string
 * @returns {Date|null} Date object or null
 */
export const fromISODate = (isoString) => {
  try {
    return parseISO(isoString);
  } catch (error) {
    console.error('Error parsing ISO date:', error);
    return null;
  }
};

/**
 * Get relative date label (Today, Tomorrow, or date)
 * @param {Date|string} date - Date to format
 * @param {string} lang - Language code
 * @returns {string} Relative date label
 */
export const getRelativeDateLabel = (date, lang = 'ar') => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    
    if (isToday(dateObj)) {
      return lang === 'ar' ? 'اليوم' : 'Today';
    }
    
    if (isTomorrow(dateObj)) {
      return lang === 'ar' ? 'غداً' : 'Tomorrow';
    }
    
    return formatDate(dateObj, 'EEEE, MMMM d', lang);
  } catch (error) {
    console.error('Error getting relative date label:', error);
    return '';
  }
};

export default {
  getLocale,
  formatDate,
  formatBookingDate,
  formatTime,
  generateDateOptions,
  generateTimeSlots,
  isPastDate,
  toISODate,
  fromISODate,
  getRelativeDateLabel,
};
