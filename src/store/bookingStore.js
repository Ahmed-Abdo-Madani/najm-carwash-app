/**
 * Booking Store - Booking state management with Zustand
 */

import { create } from 'zustand';
import bookingService from '../services/bookingService';
import { SERVICE_TYPES } from '../utils/constants';

const useBookingStore = create((set, get) => ({
  // Booking form data
  formData: {
    serviceType: SERVICE_TYPES.STANDARD,
    date: null,
    time: null,
    address: {
      street: '',
      district: '',
      city: '',
      buildingNumber: '',
      additionalInfo: '',
    },
    vehicle: {
      make: '',
      model: '',
      year: '',
      color: '',
      licensePlate: '',
      notes: '',
    },
  },

  // Current step in booking flow
  currentStep: 1,
  maxStep: 5,

  // Bookings list
  bookings: [],
  
  // Loading state
  isLoading: false,
  error: null,

  // Current booking (for confirmation)
  currentBooking: null,

  // Actions: Form data
  setFormData: (data) => set((state) => ({
    formData: { ...state.formData, ...data },
  })),

  updateAddress: (addressData) => set((state) => ({
    formData: {
      ...state.formData,
      address: { ...state.formData.address, ...addressData },
    },
  })),

  updateVehicle: (vehicleData) => set((state) => ({
    formData: {
      ...state.formData,
      vehicle: { ...state.formData.vehicle, ...vehicleData },
    },
  })),

  resetFormData: () => set({
    formData: {
      serviceType: SERVICE_TYPES.STANDARD,
      date: null,
      time: null,
      address: {
        street: '',
        district: '',
        city: '',
        buildingNumber: '',
        additionalInfo: '',
      },
      vehicle: {
        make: '',
        model: '',
        year: '',
        color: '',
        licensePlate: '',
        notes: '',
      },
    },
    currentStep: 1,
    currentBooking: null,
  }),

  // Actions: Steps
  nextStep: () => set((state) => ({
    currentStep: Math.min(state.currentStep + 1, state.maxStep),
  })),

  previousStep: () => set((state) => ({
    currentStep: Math.max(state.currentStep - 1, 1),
  })),

  setStep: (step) => set({
    currentStep: step,
  }),

  // Actions: Bookings
  createBooking: async (language = 'ar') => {
    set({ isLoading: true, error: null });
    
    try {
      const formData = get().formData;
      const booking = await bookingService.createBooking({
        ...formData,
        language,
      });
      
      set((state) => ({
        bookings: [booking, ...state.bookings],
        currentBooking: booking,
        isLoading: false,
      }));
      
      return booking;
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.message 
      });
      throw error;
    }
  },

  loadBookings: () => {
    set({ isLoading: true });
    
    try {
      const bookings = bookingService.getBookings();
      set({ bookings, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.message 
      });
    }
  },

  cancelBooking: (bookingId) => {
    const success = bookingService.cancelBooking(bookingId);
    
    if (success) {
      const bookings = bookingService.getBookings();
      set({ bookings });
    }
    
    return success;
  },

  deleteBooking: (bookingId) => {
    const success = bookingService.deleteBooking(bookingId);
    
    if (success) {
      const bookings = bookingService.getBookings();
      set({ bookings });
    }
    
    return success;
  },

  // Actions: Error handling
  clearError: () => set({ error: null }),
}));

export default useBookingStore;
