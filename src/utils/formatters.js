/**
 * Formatters - Utility functions for formatting data
 */

/**
 * Format phone number for display
 * @param {string} phone - Phone number
 * @param {string} format - Format type ('local' or 'international')
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phone, format = 'local') => {
  if (!phone) return '';
  
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Saudi phone number formatting
  if (cleaned.startsWith('966')) {
    // International format: +966 5X XXX XXXX
    if (format === 'international') {
      return `+966 ${cleaned.slice(3, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
    }
    // Local format: 05X XXX XXXX
    return `0${cleaned.slice(3, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  
  if (cleaned.startsWith('05')) {
    // Local format: 05X XXX XXXX
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  
  return phone;
};

/**
 * Format price with currency
 * @param {number} amount - Price amount
 * @param {string} lang - Language code ('ar' or 'en')
 * @param {boolean} includeCurrency - Whether to include currency symbol
 * @returns {string} Formatted price
 */
export const formatPrice = (amount, lang = 'ar', includeCurrency = true) => {
  if (amount === null || amount === undefined) return '';
  
  // Format number with locale
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
  
  if (!includeCurrency) return formatted;
  
  // Add currency
  const currency = lang === 'ar' ? 'ريال' : 'SAR';
  return lang === 'ar' ? `${formatted} ${currency}` : `${currency} ${formatted}`;
};

/**
 * Format address for display
 * @param {Object} address - Address object
 * @param {string} lang - Language code
 * @returns {string} Formatted address
 */
export const formatAddress = (address, lang = 'ar') => {
  if (!address) return '';
  
  const parts = [];
  
  if (address.buildingNumber) {
    parts.push(lang === 'ar' ? `رقم ${address.buildingNumber}` : `#${address.buildingNumber}`);
  }
  
  if (address.street) {
    parts.push(address.street);
  }
  
  if (address.district) {
    parts.push(address.district);
  }
  
  if (address.city) {
    parts.push(address.city);
  }
  
  return parts.join(lang === 'ar' ? '، ' : ', ');
};

/**
 * Format vehicle details for display
 * @param {Object} vehicle - Vehicle object
 * @param {string} lang - Language code
 * @returns {string} Formatted vehicle info
 */
export const formatVehicle = (vehicle, lang = 'ar') => {
  if (!vehicle) return '';
  
  const parts = [];
  
  if (vehicle.make) parts.push(vehicle.make);
  if (vehicle.model) parts.push(vehicle.model);
  if (vehicle.year) parts.push(vehicle.year);
  if (vehicle.color) parts.push(vehicle.color);
  
  return parts.join(' ');
};

/**
 * Format booking ID for display
 * @param {string} id - Booking ID
 * @returns {string} Formatted booking ID
 */
export const formatBookingId = (id) => {
  if (!id) return '';
  
  // Format as: BK-XXXXX-XXXXX
  if (id.startsWith('BK') && id.length > 2) {
    const rest = id.slice(2);
    const mid = Math.ceil(rest.length / 2);
    return `BK-${rest.slice(0, mid)}-${rest.slice(mid)}`;
  }
  
  return id;
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix to add (e.g., '...')
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50, suffix = '...') => {
  if (!text || text.length <= maxLength) return text;
  
  return text.slice(0, maxLength - suffix.length) + suffix;
};

/**
 * Format duration in minutes to readable format
 * @param {number} minutes - Duration in minutes
 * @param {string} lang - Language code
 * @returns {string} Formatted duration
 */
export const formatDuration = (minutes, lang = 'ar') => {
  if (!minutes) return '';
  
  if (minutes < 60) {
    return lang === 'ar' ? `${minutes} دقيقة` : `${minutes} min`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (remainingMinutes === 0) {
    return lang === 'ar' ? `${hours} ساعة` : `${hours} hr`;
  }
  
  return lang === 'ar' 
    ? `${hours} ساعة و ${remainingMinutes} دقيقة`
    : `${hours} hr ${remainingMinutes} min`;
};

/**
 * Capitalize first letter of each word
 * @param {string} text - Text to capitalize
 * @returns {string} Capitalized text
 */
export const capitalizeWords = (text) => {
  if (!text) return '';
  
  return text
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Format service type name
 * @param {string} serviceType - Service type ID
 * @param {string} lang - Language code
 * @returns {string} Formatted service type name
 */
export const formatServiceType = (serviceType, lang = 'ar') => {
  const types = {
    ar: {
      standard: 'عادي',
      premium: 'مميز',
      deluxe: 'فاخر',
    },
    en: {
      standard: 'Standard',
      premium: 'Premium',
      deluxe: 'Deluxe',
    },
  };
  
  return types[lang]?.[serviceType] || serviceType;
};

/**
 * Format booking status
 * @param {string} status - Booking status
 * @param {string} lang - Language code
 * @returns {string} Formatted status
 */
export const formatBookingStatus = (status, lang = 'ar') => {
  const statuses = {
    ar: {
      pending: 'قيد الانتظار',
      confirmed: 'مؤكد',
      inProgress: 'جاري التنفيذ',
      completed: 'مكتمل',
      cancelled: 'ملغي',
    },
    en: {
      pending: 'Pending',
      confirmed: 'Confirmed',
      inProgress: 'In Progress',
      completed: 'Completed',
      cancelled: 'Cancelled',
    },
  };
  
  return statuses[lang]?.[status] || status;
};

export default {
  formatPhoneNumber,
  formatPrice,
  formatAddress,
  formatVehicle,
  formatBookingId,
  truncateText,
  formatDuration,
  capitalizeWords,
  formatServiceType,
  formatBookingStatus,
};
