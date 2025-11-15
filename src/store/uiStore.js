/**
 * UI Store - Global UI state management with Zustand
 */

import { create } from 'zustand';

const useUIStore = create((set) => ({
  // Loading states
  isLoading: false,
  loadingMessage: '',
  
  // Modal state
  modalOpen: false,
  modalContent: null,
  modalProps: {},
  
  // Toast/notification state
  toastOpen: false,
  toastMessage: '',
  toastType: 'info', // 'success', 'error', 'warning', 'info'
  toastDuration: 4000,
  
  // Drawer/sidebar state
  drawerOpen: false,
  drawerContent: null,
  
  // Page loading state (for route transitions)
  pageLoading: false,
  
  // Actions: Loading
  setLoading: (isLoading, message = '') => set({ 
    isLoading, 
    loadingMessage: message 
  }),
  
  // Actions: Modal
  openModal: (content, props = {}) => set({ 
    modalOpen: true, 
    modalContent: content,
    modalProps: props,
  }),
  
  closeModal: () => set({ 
    modalOpen: false, 
    modalContent: null,
    modalProps: {},
  }),
  
  // Actions: Toast
  showToast: (message, type = 'info', duration = 4000) => set({ 
    toastOpen: true, 
    toastMessage: message,
    toastType: type,
    toastDuration: duration,
  }),
  
  hideToast: () => set({ 
    toastOpen: false,
    toastMessage: '',
  }),
  
  showSuccess: (message, duration = 4000) => set({ 
    toastOpen: true, 
    toastMessage: message,
    toastType: 'success',
    toastDuration: duration,
  }),
  
  showError: (message, duration = 6000) => set({ 
    toastOpen: true, 
    toastMessage: message,
    toastType: 'error',
    toastDuration: duration,
  }),
  
  showWarning: (message, duration = 5000) => set({ 
    toastOpen: true, 
    toastMessage: message,
    toastType: 'warning',
    toastDuration: duration,
  }),
  
  showInfo: (message, duration = 4000) => set({ 
    toastOpen: true, 
    toastMessage: message,
    toastType: 'info',
    toastDuration: duration,
  }),
  
  // Actions: Drawer
  openDrawer: (content) => set({ 
    drawerOpen: true, 
    drawerContent: content,
  }),
  
  closeDrawer: () => set({ 
    drawerOpen: false, 
    drawerContent: null,
  }),
  
  // Actions: Page loading
  setPageLoading: (pageLoading) => set({ pageLoading }),
}));

export default useUIStore;
