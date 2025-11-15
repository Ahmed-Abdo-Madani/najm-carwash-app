/**
 * User Store - User state and preferences management with Zustand
 */

import { create } from 'zustand';
import storageService from '../services/storageService';
import { STORAGE_KEYS, LANGUAGES, DEFAULTS } from '../utils/constants';

const useUserStore = create((set, get) => ({
  // User data
  user: null,
  isAuthenticated: false,
  
  // Language preference
  language: storageService.get(STORAGE_KEYS.LANGUAGE, DEFAULTS.LANGUAGE),
  
  // User preferences
  preferences: {
    notifications: true,
    darkMode: false,
  },

  // Actions: User
  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user 
  }),

  clearUser: () => set({ 
    user: null, 
    isAuthenticated: false 
  }),

  updateUser: (userData) => set((state) => ({
    user: state.user ? { ...state.user, ...userData } : null,
  })),

  // Actions: Language
  setLanguage: (language) => {
    storageService.set(STORAGE_KEYS.LANGUAGE, language);
    set({ language });
  },

  toggleLanguage: () => {
    const currentLang = get().language;
    const newLang = currentLang === LANGUAGES.AR ? LANGUAGES.EN : LANGUAGES.AR;
    storageService.set(STORAGE_KEYS.LANGUAGE, newLang);
    set({ language: newLang });
    return newLang;
  },

  // Actions: Preferences
  updatePreferences: (preferences) => set((state) => ({
    preferences: { ...state.preferences, ...preferences },
  })),

  toggleNotifications: () => set((state) => ({
    preferences: {
      ...state.preferences,
      notifications: !state.preferences.notifications,
    },
  })),

  toggleDarkMode: () => set((state) => ({
    preferences: {
      ...state.preferences,
      darkMode: !state.preferences.darkMode,
    },
  })),

  // Load user from storage on init
  loadUser: () => {
    const user = storageService.get(STORAGE_KEYS.USER);
    if (user) {
      set({ user, isAuthenticated: true });
    }
  },

  // Save user to storage
  saveUser: (user) => {
    storageService.set(STORAGE_KEYS.USER, user);
    set({ user, isAuthenticated: true });
  },
}));

export default useUserStore;
