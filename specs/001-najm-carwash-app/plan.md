````markdown
# Implementation Plan: Najm Car Wash Mobile Web App

**Branch**: `001-najm-carwash-app` | **Date**: November 9, 2025 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-najm-carwash-app/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a mobile-first progressive web app for Najm car wash services featuring bilingual support (Arabic/English) with iOS-style UI. Core functionality includes on-demand booking and subscription management. Frontend-only architecture using React 18 + Vite with client-side state management and mock data for investor demonstration. Designed for deployment to Render.com with focus on rapid prototyping and visual presentation.

## Technical Context

**Language/Version**: JavaScript (ES2022), React 18.2+  
**Primary Dependencies**: 
- React 18.2+ (UI framework)
- Vite 5.0+ (build tool, dev server)
- React Router 6+ (SPA routing)
- i18next + react-i18next (internationalization)
- Zustand or React Context (state management)
- date-fns (date manipulation)
- React Hook Form (form handling)
- Tailwind CSS 3+ (styling with iOS-style components)

**Storage**: localStorage (user preferences, bookings, profile data - client-side only)  
**Testing**: Vitest (unit tests), React Testing Library (component tests), Playwright (E2E optional)  
**Target Platform**: Mobile web browsers (iOS Safari 14+, Chrome Android 90+), PWA-capable  
**Project Type**: Single Page Application (SPA) - frontend only, no backend  
**Performance Goals**: 
- Initial load: <2s on 4G
- Language switch: <500ms
- Route transitions: <300ms
- Lighthouse mobile score: >90

**Constraints**: 
- Mobile-first responsive (320px-428px primary)
- RTL/LTR layout switching
- Touch-optimized (44x44px minimum targets)
- No backend API (mock data only)
- Offline-capable not required for MVP

**Scale/Scope**: 
- ~8-10 screens/views
- Mock data: 20+ Saudi names, 10+ cities
- 2 primary features (booking + subscription)
- Demo-ready for investor presentations

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Status**: ✅ PASSED (Constitution template is placeholder - no specific gates defined)

**Note**: The constitution file contains placeholder content. For this project, we proceed with standard React/Vite best practices:
- Component-based architecture
- Separation of concerns (UI, state, data, utilities)
- Testable, modular code structure
- Clear documentation and quickstart guide

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
najm-car-spec/
├── public/
│   ├── najm-logo.svg           # Logo asset
│   ├── favicon.ico
│   └── manifest.json           # PWA manifest
│
├── src/
│   ├── main.jsx                # App entry point
│   ├── App.jsx                 # Root component with router
│   │
│   ├── assets/                 # Static assets
│   │   ├── icons/
│   │   └── images/
│   │
│   ├── components/             # Reusable UI components
│   │   ├── common/             # Generic components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── BottomNav.jsx
│   │   │   └── LanguageToggle.jsx
│   │   ├── booking/            # Booking-specific
│   │   │   ├── TimeSlotPicker.jsx
│   │   │   ├── AddressForm.jsx
│   │   │   ├── BookingCard.jsx
│   │   │   └── BookingConfirmation.jsx
│   │   └── subscription/       # Subscription-specific
│   │       ├── PlanCard.jsx
│   │       ├── SubscriptionDashboard.jsx
│   │       └── RecurringSchedule.jsx
│   │
│   ├── pages/                  # Page-level components
│   │   ├── Home.jsx            # Landing/dashboard
│   │   ├── Booking.jsx         # On-demand booking flow
│   │   ├── Subscriptions.jsx   # Subscription plans
│   │   ├── Profile.jsx         # User profile & settings
│   │   └── MyBookings.jsx      # Booking history
│   │
│   ├── store/                  # State management
│   │   ├── index.js            # Store setup (Zustand)
│   │   ├── bookingStore.js     # Booking state
│   │   ├── subscriptionStore.js
│   │   ├── userStore.js
│   │   └── uiStore.js          # UI state (modals, toasts)
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── useBooking.js
│   │   ├── useSubscription.js
│   │   ├── useLocalStorage.js
│   │   └── useDirection.js     # RTL/LTR handling
│   │
│   ├── services/               # Business logic & mock data
│   │   ├── mockData.js         # Saudi Arabia mock data
│   │   ├── bookingService.js   # Booking logic
│   │   ├── subscriptionService.js
│   │   ├── validationService.js
│   │   └── storageService.js   # localStorage abstraction
│   │
│   ├── i18n/                   # Internationalization
│   │   ├── index.js            # i18next config
│   │   ├── locales/
│   │   │   ├── ar.json         # Arabic translations
│   │   │   └── en.json         # English translations
│   │   └── dateFormats.js      # Date/time localization
│   │
│   ├── styles/                 # Global styles
│   │   ├── index.css           # Tailwind imports
│   │   ├── theme.js            # Theme config (colors, etc)
│   │   └── ios-style.css       # iOS-specific styling
│   │
│   └── utils/                  # Utility functions
│       ├── dateUtils.js
│       ├── formatters.js       # Phone, price formatting
│       ├── validators.js       # Form validation
│       └── constants.js        # App constants
│
├── tests/                      # Test files
│   ├── unit/
│   │   ├── services/
│   │   └── utils/
│   └── components/
│       ├── common/
│       ├── booking/
│       └── subscription/
│
├── .env.example                # Environment variables template
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── package.json
└── README.md
```

**Structure Decision**: Single-page application architecture with clear separation of concerns. The structure follows React best practices with feature-based organization for components (booking, subscription) and centralized services/stores. All mock data and business logic isolated in services layer for easy testing and future backend integration.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

**N/A** - No constitution violations. Project follows standard React/Vite SPA patterns.

````
