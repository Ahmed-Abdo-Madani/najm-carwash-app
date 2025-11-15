# Tasks: Najm Car Wash Mobile Web App - MVP

**Branch**: `001-najm-carwash-app`  
**Input**: Design documents from `/specs/001-najm-carwash-app/`  
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/service-interfaces.md

**MVP Scope**: User Stories 1 & 2 (P1) - On-demand booking with bilingual support for local browser testing

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create React + Vite project with all required dependencies

- [x] T001 Initialize Vite + React project with npm create vite@latest
- [x] T002 Install core dependencies: react-router-dom, i18next, react-i18next, zustand, date-fns, react-hook-form
- [x] T003 Install Tailwind CSS and configure postcss in postcss.config.js and tailwind.config.js
- [x] T004 Copy logo from C:\Users\Design_Bench_12\Desktop\khayal\SVG\najm-logo.svg to public/najm-logo.svg
- [x] T005 [P] Create directory structure: src/components/{common,booking}, src/pages, src/store, src/services, src/i18n, src/hooks, src/utils, src/styles
- [x] T006 [P] Configure Tailwind theme in tailwind.config.js with colors (primary: #192341, background: #FFFFFF)
- [x] T007 [P] Create src/styles/index.css with Tailwind imports and iOS-style custom classes
- [x] T008 Create index.html with proper meta tags, RTL/LTR support, and Arabic/English fonts

---

## Phase 2: Foundational (Core Infrastructure)

**Purpose**: Essential infrastructure needed before any user story implementation

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Setup i18next configuration in src/i18n/index.js with language detection and persistence
- [x] T010 [P] Create Arabic translations file src/i18n/locales/ar.json with common keys (navigation, buttons, errors)
- [x] T011 [P] Create English translations file src/i18n/locales/en.json with common keys (navigation, buttons, errors)
- [x] T012 Create StorageService in src/services/storageService.js with get/set/remove/clear methods
- [x] T013 Create ValidationService in src/services/validationService.js with Saudi phone, Arabic/English text validators
- [x] T014 Create MockDataService in src/services/mockData.js with Saudi cities, names, and service providers (20+ names, 10+ cities)
- [x] T015 Create utility constants in src/utils/constants.js (storage keys, service types, pricing)
- [x] T016 [P] Create date utilities in src/utils/dateUtils.js for formatting and time slot generation
- [x] T017 [P] Create formatters in src/utils/formatters.js for phone numbers, prices (SAR), dates
- [x] T018 Create UI store in src/store/uiStore.js with Zustand for modals, toasts, loading states
- [x] T019 Create main App component in src/App.jsx with React Router setup (HashRouter) and i18n provider
- [x] T020 Create main entry point in src/main.jsx importing App and styles

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 2 - Language & Navigation (Priority: P1) 🎯

**Goal**: Enable bilingual experience (Arabic/English) with iOS-style bottom navigation

**Independent Test**: Open app, toggle between Arabic/English, navigate all screens - all text changes correctly, layout switches RTL/LTR

**Why First**: This is foundational UI infrastructure that User Story 1 depends on. All components need bilingual support.

### Implementation for User Story 2

- [x] T021 [P] [US2] Create LanguageToggle component in src/components/common/LanguageToggle.jsx with i18next integration
- [x] T022 [P] [US2] Create BottomNav component in src/components/common/BottomNav.jsx with iOS-style tabs (Home, Booking, Profile)
- [x] T023 [US2] Create useDirection custom hook in src/hooks/useDirection.js to manage RTL/LTR based on language
- [x] T024 [US2] Create Layout wrapper component in src/components/common/Layout.jsx with LanguageToggle and BottomNav
- [x] T025 [US2] Update App.jsx to wrap routes with Layout component and apply direction attribute
- [x] T026 [P] [US2] Create Home page in src/pages/Home.jsx with welcome message, service overview, and quick actions
- [x] T027 [P] [US2] Add navigation translations to ar.json and en.json (home, booking, subscriptions, profile labels)
- [x] T028 [US2] Create user store in src/store/userStore.js with language preference persistence to localStorage

**Checkpoint**: Language toggle and navigation working - can test in both Arabic and English

---

## Phase 4: User Story 1 - On-Demand Booking (Priority: P1) 🎯 MVP Core

**Goal**: Enable customers to book a one-time car wash service with date, time, address, and vehicle details

**Independent Test**: Complete full booking flow - select service type, choose time slot, enter address and vehicle, receive confirmation with provider details

### Common UI Components for User Story 1

- [x] T029 [P] [US1] Create Button component in src/components/common/Button.jsx with iOS-style variants (primary, secondary)
- [x] T030 [P] [US1] Create Input component in src/components/common/Input.jsx with label, error state, and RTL support
- [x] T031 [P] [US1] Create Card component in src/components/common/Card.jsx with iOS-style rounded corners and shadow
- [x] T032 [P] [US1] Create Select component in src/components/common/Select.jsx for dropdowns (cities, service types)

### Booking Data & Services

- [x] T033 [US1] Create BookingService in src/services/bookingService.js with getAvailableSlots, createBooking, getBookings methods
- [x] T034 [US1] Create booking store in src/store/bookingStore.js with Zustand for booking state, form data, and bookings list
- [x] T035 [US1] Add booking translations to ar.json and en.json (service types, time slots, form labels, confirmation messages)

### Booking Flow Components

- [x] T036 [US1] Create ServiceTypeSelector component in src/components/booking/ServiceTypeSelector.jsx displaying standard/premium/deluxe with pricing
- [x] T037 [US1] Create TimeSlotPicker component in src/components/booking/TimeSlotPicker.jsx with date picker and hourly slots (8 AM - 8 PM)
- [x] T038 [US1] Create AddressForm component in src/components/booking/AddressForm.jsx with bilingual address fields and city selector
- [x] T039 [US1] Create VehicleForm component in src/components/booking/VehicleForm.jsx with make, model, year, color, license plate
- [x] T040 [US1] Create BookingConfirmation component in src/components/booking/BookingConfirmation.jsx showing service details and provider info

### Booking Page Integration

- [x] T041 [US1] Create Booking page in src/pages/Booking.jsx with multi-step form flow (service → time → address → vehicle → confirm)
- [x] T042 [US1] Implement form validation in Booking page using react-hook-form and validationService
- [x] T043 [US1] Create MyBookings page in src/pages/MyBookings.jsx displaying booking history with status badges
- [x] T044 [US1] Add booking routes to App.jsx (/booking, /booking/confirm, /my-bookings)
- [x] T045 [US1] Create BookingCard component in src/components/booking/BookingCard.jsx for displaying booking in list view

### Polish for User Story 1

- [x] T046 [US1] Add loading states to booking creation flow
- [x] T047 [US1] Add success/error toasts after booking creation using uiStore
- [x] T048 [US1] Add form data persistence during booking flow (save progress in bookingStore)
- [x] T049 [US1] Implement slot availability checking to prevent double-booking

**Checkpoint**: Complete on-demand booking flow functional - can create bookings and view them

---

## Phase 5: Profile Management (Simplified for MVP)

**Goal**: Basic profile page for testing, not full User Story 4 implementation

**Note**: This is simplified for MVP - full profile management (US4) deferred to post-MVP

- [x] T050 [P] Create simplified Profile page in src/pages/Profile.jsx displaying language preference and mock user info
- [x] T051 [P] Add profile route to App.jsx (/profile)
- [x] T052 Add profile translations to ar.json and en.json (profile labels, settings)

**Checkpoint**: Basic profile view available for navigation testing

---

## Phase 6: Polish & MVP Finalization

**Purpose**: Final touches for local browser testing

- [x] T053 Add global error boundary in App.jsx for graceful error handling
- [x] T054 [P] Implement responsive CSS ensuring 320px-428px mobile viewport support
- [x] T055 [P] Add iOS-style animations to components (button press, page transitions) in src/styles/ios-style.css
- [x] T056 Add 404 Not Found page in src/pages/NotFound.jsx
- [x] T057 Verify all touch targets are 44x44px minimum across all components
- [x] T058 Test booking flow in both Arabic and English languages
- [x] T059 Test RTL layout in Arabic with proper text alignment and icon flipping
- [x] T060 Add README.md with local development instructions (npm install, npm run dev)
- [x] T061 Verify logo displays correctly in navigation
- [x] T062 Test localStorage persistence (language preference, bookings survive refresh)

**Checkpoint**: MVP ready for local browser testing at http://localhost:5173

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **User Story 2 (Phase 3)**: Depends on Foundational - MUST complete before US1
- **User Story 1 (Phase 4)**: Depends on Foundational + US2 (needs language/navigation)
- **Profile (Phase 5)**: Depends on Foundational + US2 (needs navigation)
- **Polish (Phase 6)**: Depends on all previous phases

### User Story Dependencies

- **US2 (Language/Navigation)**: No dependencies on other stories - provides foundation
- **US1 (Booking)**: Depends on US2 completion (uses language toggle, navigation, layout)
- **Profile (Simplified)**: Depends on US2 (uses navigation)

### Within Each Phase

**Phase 2 (Foundational)**:
- i18n setup (T009) → translation files (T010, T011)
- Services (T012-T014) can run in parallel
- Utils (T015-T017) can run in parallel
- Stores (T018) after services
- App setup (T019-T020) at end

**Phase 3 (US2)**:
- Language components (T021-T022) in parallel
- Hook (T023) → Layout (T024) → App integration (T025)
- Home page (T026) in parallel with translations (T027)
- User store (T028) last

**Phase 4 (US1)**:
- Common components (T029-T032) all in parallel
- Services (T033-T034) → then booking components (T036-T040) in parallel
- Page integration (T041-T045) sequentially
- Polish (T046-T049) at end

### Parallel Opportunities

**Phase 1 Setup**:
```bash
T005 (directories), T006 (tailwind config), T007 (styles) - all parallel
```

**Phase 2 Foundational**:
```bash
# Services layer (parallel):
T012 (storageService), T013 (validationService), T014 (mockData)

# Utils layer (parallel):
T015 (constants), T016 (dateUtils), T017 (formatters)

# Translations (parallel):
T010 (ar.json), T011 (en.json)
```

**Phase 3 US2**:
```bash
# Components (parallel):
T021 (LanguageToggle), T022 (BottomNav)

# Later (parallel):
T026 (Home page), T027 (translations)
```

**Phase 4 US1**:
```bash
# Common components (parallel):
T029 (Button), T030 (Input), T031 (Card), T032 (Select)

# Booking components (parallel after T033-T035):
T036 (ServiceTypeSelector), T037 (TimeSlotPicker), 
T038 (AddressForm), T039 (VehicleForm), T040 (BookingConfirmation)
```

---

## Implementation Strategy

### MVP First (Recommended)

**Goal**: Get functional booking demo running in browser

1. **Day 1**: Complete Phase 1 (Setup) + Phase 2 (Foundational)
2. **Day 2**: Complete Phase 3 (US2 - Language & Navigation)
3. **Day 3-4**: Complete Phase 4 (US1 - Booking Flow)
4. **Day 5**: Complete Phase 5 (Profile) + Phase 6 (Polish)

**Result**: Working MVP with on-demand booking and bilingual support testable in browser

### Local Testing Checklist

After completing all tasks, verify:

- [ ] Run `npm run dev` and app loads at http://localhost:5173
- [ ] App defaults to Arabic language
- [ ] Language toggle switches to English immediately
- [ ] Bottom navigation works (Home, Booking, Profile tabs)
- [ ] Can complete full booking flow: service → date/time → address → vehicle → confirmation
- [ ] Booking appears in "My Bookings" page
- [ ] Language preference persists after page refresh
- [ ] Booking data persists in localStorage after refresh
- [ ] All text displays correctly in both Arabic (RTL) and English (LTR)
- [ ] Touch targets are 44x44px minimum on mobile viewport (320-428px)
- [ ] Najm logo displays in navigation
- [ ] Service provider details show in booking confirmation

---

## Out of Scope for MVP

**Deferred to Post-MVP** (can be added later):

- User Story 3 (Subscriptions) - P2 priority
- User Story 4 (Full Profile Management) - P3 priority
- Advanced form validation (basic validation only in MVP)
- Error recovery flows
- Booking cancellation
- Booking history filtering/search
- Performance optimization
- Unit/integration tests
- PWA features (offline, install prompt)
- Deployment to Render.com

---

## Task Summary

- **Total Tasks**: 62
- **Phase 1 (Setup)**: 8 tasks
- **Phase 2 (Foundational)**: 12 tasks (CRITICAL - blocks all stories)
- **Phase 3 (US2 - Language/Navigation)**: 8 tasks
- **Phase 4 (US1 - Booking)**: 21 tasks
- **Phase 5 (Profile - Simplified)**: 3 tasks
- **Phase 6 (Polish)**: 10 tasks

**Parallel Tasks**: 22 tasks marked [P] can run in parallel within their phase

**MVP Core**: Phases 1-4 (49 tasks) deliver functional booking with bilingual support

**Estimated Time**: 3-5 development days for experienced React developer

---

## Getting Started

### Quick Start Commands

```bash
# Navigate to project directory
cd C:\Users\Design_Bench_12\Documents\specifity\najm_car_spec\najm_car_spec

# Create Vite project (if not already done)
npm create vite@latest . -- --template react

# Install dependencies
npm install

# Install additional packages
npm install react-router-dom i18next react-i18next i18next-browser-languagedetector zustand date-fns react-hook-form

# Install Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Start dev server
npm run dev

# Open browser
# http://localhost:5173
```

### Development Flow

1. Start with T001 (project initialization)
2. Complete each task sequentially OR parallelize [P] tasks
3. Test after each checkpoint
4. Commit progress frequently
5. Verify localStorage data in browser DevTools → Application → Local Storage

### Testing in Browser

**Chrome DevTools**:
- F12 → Toggle Device Toolbar (Ctrl+Shift+M)
- Select iPhone 14 Pro (393px) or iPhone SE (375px)
- Test both portrait and landscape

**Language Testing**:
- Toggle language in app UI
- Verify all text changes
- Check RTL layout in Arabic (text right-aligned, icons flipped)
- Refresh page and verify language persists

**Booking Testing**:
- Complete full flow
- Check localStorage: DevTools → Application → Local Storage → `najm_bookings`
- Verify booking appears in My Bookings page
- Create multiple bookings and verify they all persist

---

## Notes

- All paths are relative to project root
- [P] tasks use different files - safe to parallelize
- Test language switching after completing US2
- Test full booking flow after completing US1
- localStorage key prefix: `najm_`
- Default language: Arabic (`ar`)
- Viewport: 320-428px (mobile-first)
- Color scheme: #192341 (primary), #FFFFFF (background)

**Ready to start building!** 🚀
