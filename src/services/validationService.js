/**
 * ValidationService - Validation utilities for Saudi Arabia context
 */

class ValidationService {
  /**
   * Validate Saudi phone number
   * Formats: 05XXXXXXXX, +9665XXXXXXXX, 9665XXXXXXXX
   * @param {string} phone - Phone number to validate
   * @returns {boolean} Validation result
   */
  validateSaudiPhone(phone) {
    if (!phone) return false;
    
    // Remove spaces and dashes
    const cleaned = phone.replace(/[\s\-]/g, '');
    
    // Saudi phone patterns
    const patterns = [
      /^05\d{8}$/,           // 05XXXXXXXX
      /^\+9665\d{8}$/,       // +9665XXXXXXXX
      /^9665\d{8}$/,         // 9665XXXXXXXX
    ];
    
    return patterns.some(pattern => pattern.test(cleaned));
  }

  /**
   * Format Saudi phone number to standard format
   * @param {string} phone - Phone number to format
   * @returns {string} Formatted phone number
   */
  formatSaudiPhone(phone) {
    if (!phone) return '';
    
    const cleaned = phone.replace(/[\s\-]/g, '');
    
    // Convert to standard format: 05XXXXXXXX
    if (cleaned.startsWith('+9665')) {
      return '0' + cleaned.slice(4);
    } else if (cleaned.startsWith('9665')) {
      return '0' + cleaned.slice(3);
    } else if (cleaned.startsWith('05')) {
      return cleaned;
    }
    
    return phone;
  }

  /**
   * Validate Arabic text (contains Arabic characters)
   * @param {string} text - Text to validate
   * @returns {boolean} Validation result
   */
  validateArabicText(text) {
    if (!text) return false;
    
    // Check if text contains at least one Arabic character
    const arabicPattern = /[\u0600-\u06FF]/;
    return arabicPattern.test(text);
  }

  /**
   * Validate English text (contains only English characters, numbers, spaces)
   * @param {string} text - Text to validate
   * @returns {boolean} Validation result
   */
  validateEnglishText(text) {
    if (!text) return false;
    
    // Only English letters, numbers, spaces, and common punctuation
    const englishPattern = /^[a-zA-Z0-9\s\-.,!?']+$/;
    return englishPattern.test(text);
  }

  /**
   * Validate email address
   * @param {string} email - Email to validate
   * @returns {boolean} Validation result
   */
  validateEmail(email) {
    if (!email) return false;
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

  /**
   * Validate required field
   * @param {any} value - Value to validate
   * @returns {boolean} Validation result
   */
  validateRequired(value) {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  }

  /**
   * Validate license plate (Saudi format)
   * @param {string} plate - License plate to validate
   * @returns {boolean} Validation result
   */
  validateLicensePlate(plate) {
    if (!plate) return false;
    
    // Saudi plates can have Arabic or English letters with numbers
    // Accept various formats
    const cleaned = plate.replace(/[\s\-]/g, '');
    return cleaned.length >= 3 && cleaned.length <= 10;
  }

  /**
   * Validate year (car year)
   * @param {number|string} year - Year to validate
   * @returns {boolean} Validation result
   */
  validateYear(year) {
    const yearNum = parseInt(year);
    const currentYear = new Date().getFullYear();
    return yearNum >= 1950 && yearNum <= currentYear + 1;
  }

  /**
   * Validate date is in the future
   * @param {Date|string} date - Date to validate
   * @returns {boolean} Validation result
   */
  validateFutureDate(date) {
    const dateObj = date instanceof Date ? date : new Date(date);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return dateObj >= now;
  }

  /**
   * Get validation error message
   * @param {string} field - Field name
   * @param {string} type - Validation type
   * @param {string} lang - Language ('ar' or 'en')
   * @returns {string} Error message
   */
  getErrorMessage(field, type, lang = 'ar') {
    const messages = {
      ar: {
        required: 'هذا الحقل مطلوب',
        phone: 'رقم الهاتف غير صحيح',
        email: 'البريد الإلكتروني غير صحيح',
        arabic: 'يجب أن يحتوي على أحرف عربية',
        english: 'يجب أن يحتوي على أحرف إنجليزية فقط',
        plate: 'رقم اللوحة غير صحيح',
        year: 'السنة غير صحيحة',
        futureDate: 'يجب اختيار تاريخ في المستقبل',
      },
      en: {
        required: 'This field is required',
        phone: 'Invalid phone number',
        email: 'Invalid email address',
        arabic: 'Must contain Arabic characters',
        english: 'Must contain only English characters',
        plate: 'Invalid license plate',
        year: 'Invalid year',
        futureDate: 'Must select a future date',
      },
    };
    
    return messages[lang]?.[type] || messages[lang]?.required || 'Invalid input';
  }
}

// Export singleton instance
export default new ValidationService();
