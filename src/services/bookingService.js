/**
 * BookingService - Handles booking operations
 */

import storageService from './storageService';
import mockDataService from './mockData';
import { STORAGE_KEYS, BOOKING_STATUS } from '../utils/constants';
import { generateTimeSlots } from '../utils/dateUtils';

class BookingService {
  /**
   * Get available time slots for a date
   * @param {Date} date - Date to get slots for
   * @param {string} serviceType - Service type ID
   * @returns {Array} Available time slots
   */
  getAvailableSlots(date, serviceType = 'standard') {
    // In a real app, this would call an API
    // For MVP, we use mock data
    return mockDataService.generateTimeSlots(date);
  }

  /**
   * Create a new booking
   * @param {Object} bookingData - Booking details
   * @returns {Promise<Object>} Created booking with provider assignment
   */
  async createBooking(bookingData) {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Generate booking ID
      const bookingId = mockDataService.generateBookingId();

      // Assign random provider
      const provider = mockDataService.getRandomProvider(bookingData.language || 'ar');

      // Get service details
      const service = mockDataService.getServiceTypeById(
        bookingData.serviceType, 
        bookingData.language || 'ar'
      );

      // Create booking object
      const booking = {
        id: bookingId,
        ...bookingData,
        provider,
        service,
        status: BOOKING_STATUS.CONFIRMED,
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      const existingBookings = this.getBookings();
      const updatedBookings = [booking, ...existingBookings];
      storageService.set(STORAGE_KEYS.BOOKINGS, updatedBookings);

      return booking;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw new Error('Failed to create booking');
    }
  }

  /**
   * Get all bookings
   * @returns {Array} Array of bookings
   */
  getBookings() {
    return storageService.get(STORAGE_KEYS.BOOKINGS, []);
  }

  /**
   * Get booking by ID
   * @param {string} bookingId - Booking ID
   * @returns {Object|null} Booking object or null
   */
  getBookingById(bookingId) {
    const bookings = this.getBookings();
    return bookings.find(booking => booking.id === bookingId) || null;
  }

  /**
   * Update booking status
   * @param {string} bookingId - Booking ID
   * @param {string} status - New status
   * @returns {boolean} Success status
   */
  updateBookingStatus(bookingId, status) {
    try {
      const bookings = this.getBookings();
      const bookingIndex = bookings.findIndex(b => b.id === bookingId);
      
      if (bookingIndex === -1) {
        return false;
      }

      bookings[bookingIndex].status = status;
      bookings[bookingIndex].updatedAt = new Date().toISOString();
      
      storageService.set(STORAGE_KEYS.BOOKINGS, bookings);
      return true;
    } catch (error) {
      console.error('Error updating booking status:', error);
      return false;
    }
  }

  /**
   * Cancel booking
   * @param {string} bookingId - Booking ID
   * @returns {boolean} Success status
   */
  cancelBooking(bookingId) {
    return this.updateBookingStatus(bookingId, BOOKING_STATUS.CANCELLED);
  }

  /**
   * Delete booking
   * @param {string} bookingId - Booking ID
   * @returns {boolean} Success status
   */
  deleteBooking(bookingId) {
    try {
      const bookings = this.getBookings();
      const filteredBookings = bookings.filter(b => b.id !== bookingId);
      
      storageService.set(STORAGE_KEYS.BOOKINGS, filteredBookings);
      return true;
    } catch (error) {
      console.error('Error deleting booking:', error);
      return false;
    }
  }

  /**
   * Get upcoming bookings
   * @returns {Array} Upcoming bookings
   */
  getUpcomingBookings() {
    const bookings = this.getBookings();
    const now = new Date();
    
    return bookings.filter(booking => {
      const bookingDate = new Date(booking.date);
      return bookingDate >= now && booking.status !== BOOKING_STATUS.CANCELLED;
    });
  }

  /**
   * Get past bookings
   * @returns {Array} Past bookings
   */
  getPastBookings() {
    const bookings = this.getBookings();
    const now = new Date();
    
    return bookings.filter(booking => {
      const bookingDate = new Date(booking.date);
      return bookingDate < now || booking.status === BOOKING_STATUS.COMPLETED;
    });
  }
}

// Export singleton instance
export default new BookingService();
