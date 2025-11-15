# Research: Najm Car Wash Mobile Web App

**Date**: November 9, 2025  
**Feature**: 001-najm-carwash-app  
**Phase**: 0 - Research & Technology Decisions

## Overview

This document captures technical decisions, research findings, and rationale for the Najm car wash mobile web application. The app is designed as a frontend-only demonstration for investors, focusing on mobile-first experience with bilingual support.

---

## 1. Frontend Framework Selection

### Decision: React 18 + Vite

**Rationale**:
- **React 18**: Industry standard with excellent mobile performance, large ecosystem, and investor familiarity
- **Vite**: Lightning-fast dev server, optimized production builds, superior developer experience over Create React App
- **Component reusability**: Fits well with iOS-style component library approach
- **Hook-based state**: Modern patterns for managing bookings, subscriptions, and UI state

**Alternatives Considered**:
- **Next.js**: Overkill for frontend-only app; SSR/SSG not needed for demo
- **Vue 3**: Less familiar to most investors; smaller ecosystem
- **Svelte**: Smaller bundle but less ecosystem support; harder to find developers
- **Vanilla JS**: Too much boilerplate; slower development time

**Best Practices**:
- Use functional components with hooks exclusively
- Implement code splitting for route-based chunking
- Lazy load heavy components (date pickers, charts)
- Follow Airbnb React style guide

---

## 2. Internationalization (i18n) Strategy

### Decision: i18next + react-i18next

**Rationale**:
- **Industry standard**: Most mature i18n solution for React
- **RTL support**: Built-in directionality handling for Arabic
- **Namespace support**: Organize translations by feature (booking, subscription, common)
- **Dynamic loading**: Can load translations on-demand (future optimization)
- **Format support**: Handles pluralization, dates, numbers in both languages

**Alternatives Considered**:
- **React Intl (FormatJS)**: More verbose API; heavier bundle
- **Polyglot**: Simpler but lacks RTL and advanced features
- **Custom solution**: Too much work for proper RTL handling

**Implementation Approach**:
```javascript
// Structure
i18n/
├── index.js              // i18next config
├── locales/
│   ├── ar.json          // Arabic (default)
│   └── en.json          // English
└── dateFormats.js       // Locale-specific formatting
```

**Best Practices**:
- Use JSON format for translations (not nested objects initially)
- Namespace by feature: `booking.title`, `subscription.monthly`
- Store language preference in localStorage
- Wrap App with I18nextProvider
- Use `useTranslation()` hook in components
- Test both languages in every screen

---

## 3. State Management

### Decision: Zustand

**Rationale**:
- **Simplicity**: Much simpler than Redux; less boilerplate
- **Performance**: Only re-renders components using changed state
- **No context hell**: Avoids prop drilling without React Context complexity
- **DevTools**: Redux DevTools compatible
- **TypeScript ready**: Excellent TS support for future enhancement
- **Small bundle**: ~1KB minified

**Alternatives Considered**:
- **React Context**: Works for small apps but re-render issues at scale
- **Redux Toolkit**: Too heavy for demo app; overkill for client-only state
- **Jotai/Recoil**: More atomic but less intuitive; steeper learning curve
- **MobX**: Requires decorator setup; less popular

**Store Structure**:
```javascript
stores/
├── bookingStore.js       // Current booking flow state
├── subscriptionStore.js  // Subscription state
├── userStore.js          // Profile, preferences, saved data
└── uiStore.js           // Modals, toasts, loading states
```

**Best Practices**:
- Keep stores focused (single responsibility)
- Use immer middleware for immutable updates
- Persist user data to localStorage via middleware
- Separate transient UI state from persistent data state

---

## 4. Styling Approach

### Decision: Tailwind CSS 3 + Custom iOS Components

**Rationale**:
- **Rapid prototyping**: Utility-first approach speeds up development
- **Mobile-first**: Built-in responsive design utilities
- **Customization**: Easy to define brand colors (#192341, white)
- **RTL support**: `rtl:` variant for Arabic layout
- **Tree-shaking**: Only includes used utilities in production
- **iOS styling**: Can create custom component classes matching iOS design

**Alternatives Considered**:
- **CSS Modules**: More boilerplate; harder to maintain consistency
- **Styled Components**: Runtime cost; larger bundle
- **Material-UI**: Google's design language, not iOS-style
- **Chakra UI**: Good but opinionated; harder to customize

**Custom Theme Configuration**:
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#192341',    // Dark blue
        background: '#FFFFFF', // White
        'ios-gray': '#F2F2F7'  // iOS system gray
      },
      borderRadius: {
        'ios': '10px',
        'ios-card': '12px'
      },
      boxShadow: {
        'ios': '0 0 10px rgba(0,0,0,0.05)'
      }
    }
  }
}
```

**Best Practices**:
- Create reusable component classes for iOS elements
- Use `clsx` or `classnames` for conditional styling
- Implement dark mode support (future enhancement)
- Test on actual iOS devices for visual parity

---

## 5. Routing Strategy

### Decision: React Router 6 (Hash Router for Render deployment)

**Rationale**:
- **SPA standard**: De facto routing solution for React
- **Code splitting**: Supports lazy loading routes
- **Hash routing**: Works on Render.com without server configuration
- **Nested routes**: Clean organization of booking/subscription flows
- **Programmatic navigation**: Easy to redirect after form submissions

**Alternatives Considered**:
- **TanStack Router**: Too new; less documentation
- **Wouter**: Minimal but lacks features for complex flows
- **Custom routing**: Reinventing the wheel

**Route Structure**:
```javascript
/                    # Home/Dashboard
/booking            # On-demand booking flow
/booking/confirm    # Booking confirmation
/subscriptions      # Subscription plans
/subscriptions/new  # New subscription flow
/my-bookings        # Booking history
/profile            # User profile
```

**Best Practices**:
- Use `HashRouter` for static hosting on Render
- Implement route-based code splitting
- Add loading states for lazy routes
- Use `<Outlet>` for nested route layouts

---

## 6. Form Handling

### Decision: React Hook Form

**Rationale**:
- **Performance**: Uncontrolled components; minimal re-renders
- **Validation**: Built-in validation + custom rules
- **Arabic/English support**: Handles bidirectional text input
- **Error handling**: Easy error message display
- **File size**: Lightweight (~8KB)

**Alternatives Considered**:
- **Formik**: Heavier; more re-renders
- **Manual state**: Too much boilerplate for multiple forms
- **Native HTML**: Limited validation; poor UX

**Best Practices**:
- Combine with Zod or Yup for schema validation
- Create reusable form components (Input, Select, etc.)
- Handle Saudi phone number validation: `^(\\+966|0)?5[0-9]{8}$`
- Validate Arabic characters: `[\u0600-\u06FF\s]+`

---

## 7. Date/Time Handling

### Decision: date-fns

**Rationale**:
- **Lightweight**: Modular; only import what you need
- **i18n support**: Locale-specific formatting
- **Immutability**: Pure functions
- **Tree-shakeable**: Smaller bundle than Moment.js
- **Arabic calendar**: Supports Islamic/Hijri dates if needed

**Alternatives Considered**:
- **Day.js**: Smaller but less features
- **Moment.js**: Deprecated; huge bundle size
- **Luxon**: Similar to date-fns but larger
- **Native Date**: Too limited; poor i18n support

**Best Practices**:
- Use `format()` with locale for display
- Store dates as ISO strings in localStorage
- Handle Saudi Arabia timezone (Asia/Riyadh)
- Format time in 12-hour for English, 24-hour for Arabic

---

## 8. Mock Data Strategy

### Decision: Static JSON + Service Layer

**Rationale**:
- **Simplicity**: No backend needed for demo
- **Realistic**: Can include 20+ Saudi names, cities, addresses
- **Testable**: Easy to test services with predictable data
- **Future-proof**: Service layer can swap to real API later

**Data Sources**:
- Saudi Arabian cities: Riyadh, Jeddah, Dammam, Makkah, Madinah, Taif, Tabuk, Buraidah, Khobar, Najran
- Common Saudi names: محمد (Mohammed), فهد (Fahd), عبدالله (Abdullah), خالد (Khalid), etc.
- Service providers: Mock profiles with Arabic/English names
- Time slots: 8 AM - 8 PM, hourly intervals

**Structure**:
```javascript
// services/mockData.js
export const saudiCities = [...]
export const serviceProviders = [...]
export const mockUser = {...}
export const availableSlots = [...]
```

**Best Practices**:
- Use realistic Saudi phone numbers: +966 5X XXX XXXX
- Include Arabic and English for all text fields
- Generate consistent mock IDs (UUIDs)
- Simulate API delays with setTimeout for realism

---

## 9. Storage Strategy

### Decision: localStorage with Service Abstraction

**Rationale**:
- **Persistence**: Survives page refreshes
- **No backend**: Perfect for demo/MVP
- **Simple API**: Key-value storage
- **Synchronous**: No async complexity for demo
- **5-10MB limit**: Sufficient for user profiles + bookings

**Alternatives Considered**:
- **IndexedDB**: Too complex for simple data
- **SessionStorage**: Lost on browser close
- **Cookies**: Size limits; not designed for app state

**Storage Keys**:
```javascript
'najm_user_profile'
'najm_language_preference'  // 'ar' | 'en'
'najm_bookings'             // Array of booking objects
'najm_subscription'         // Current subscription
'najm_saved_addresses'
'najm_saved_vehicles'
```

**Best Practices**:
- Create storageService.js abstraction
- Handle JSON parse errors gracefully
- Implement migration strategy for schema changes
- Clear data on logout/reset
- Add version field to stored objects

---

## 10. iOS-Style UI Components

### Decision: Custom Components with Tailwind

**Rationale**:
- **Brand control**: Full control over look and feel
- **Performance**: No heavy UI library overhead
- **Learning**: iOS Human Interface Guidelines adherence
- **Customization**: Easy to match exact design requirements

**Key iOS Elements to Replicate**:
- **Bottom Tab Bar**: Fixed navigation with icons + labels
- **Cards**: Rounded corners (12px), subtle shadows
- **Buttons**: Filled (primary), tinted, plain variants
- **Input Fields**: Rounded, labeled, error states
- **Lists**: Swipeable, separators, chevrons
- **Modal Sheets**: Slide up from bottom
- **Toggle Switch**: iOS-style animations
- **Loading States**: Native spinner styles

**Component Library Structure**:
```javascript
components/common/
├── Button.jsx           // Primary, secondary, text variants
├── Input.jsx            // Text, phone, with validation
├── Card.jsx             // Container with iOS styling
├── BottomNav.jsx        // Tab bar navigation
├── Modal.jsx            // Bottom sheet style
├── Toggle.jsx           // iOS switch
├── Badge.jsx            // Notification badges
└── Spinner.jsx          // Loading indicator
```

**Best Practices**:
- Use `translate3d` for smooth animations
- Implement haptic feedback simulation (visual cues)
- Follow iOS spacing: 8px, 16px, 24px grid
- Use SF Pro Display font (or system font stack)
- Test on real iOS devices for accuracy

---

## 11. Deployment to Render.com

### Decision: Static Site Deployment

**Rationale**:
- **Free tier**: Sufficient for demo/investor presentations
- **Auto-deploy**: GitHub integration for CI/CD
- **CDN**: Fast global delivery
- **HTTPS**: Automatic SSL certificates
- **Custom domain**: Can use custom domain if needed

**Build Configuration**:
```json
// package.json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

**Render Configuration** (render.yaml):
```yaml
services:
  - type: web
    name: najm-car-wash
    env: static
    buildCommand: npm run build
    staticPublishPath: ./dist
    routes:
      - type: rewrite
        source: /*
        destination: /index.html
```

**Alternatives Considered**:
- **Vercel**: Good but overkill for simple SPA
- **Netlify**: Similar to Render; no specific advantage
- **GitHub Pages**: Requires additional config for SPA routing
- **AWS S3 + CloudFront**: Too complex for demo

**Best Practices**:
- Use environment variables for API URLs (future)
- Implement proper meta tags for sharing
- Add PWA manifest for mobile installation
- Enable gzip compression
- Set proper cache headers

---

## 12. Performance Optimization

### Strategies for 2-Second Load Time

**Decisions**:
1. **Code Splitting**: Route-based chunks
2. **Lazy Loading**: Heavy components (calendar, charts)
3. **Image Optimization**: SVG for logo, WebP for photos
4. **Font Loading**: Subset fonts, preload critical fonts
5. **Tree Shaking**: Vite's built-in optimization
6. **Minification**: Terser for JS, cssnano for CSS
7. **Preloading**: Critical resources with `<link rel="preload">`

**Monitoring**:
- Lighthouse CI in GitHub Actions
- Bundle size analysis with `vite-bundle-visualizer`
- Web Vitals tracking

**Targets**:
- First Contentful Paint (FCP): <1.5s
- Largest Contentful Paint (LCP): <2.0s
- Time to Interactive (TTI): <2.5s
- Bundle size: <200KB gzipped

---

## 13. Accessibility Considerations

### Decision: WCAG 2.1 Level AA Compliance

**Key Features**:
- **Keyboard navigation**: Full app navigable without mouse
- **Screen reader support**: ARIA labels for all interactive elements
- **Color contrast**: 4.5:1 for text, 3:1 for UI components
- **Touch targets**: Minimum 44x44px (iOS guideline)
- **Focus indicators**: Visible focus states
- **Error messages**: Clear, associated with fields

**RTL Accessibility**:
- Proper `dir="rtl"` on root element for Arabic
- Logical properties: `margin-inline-start` vs `margin-left`
- Flip icons/arrows for RTL context

**Best Practices**:
- Use semantic HTML (`<button>`, `<nav>`, etc.)
- Test with VoiceOver (iOS) and TalkBack (Android)
- Add `lang` attribute: `<html lang="ar">` or `lang="en"`
- Provide text alternatives for icons

---

## 14. Testing Strategy

### Decision: Vitest + React Testing Library

**Rationale**:
- **Vitest**: Vite-native test runner; fast and modern
- **React Testing Library**: User-centric testing philosophy
- **No E2E initially**: Playwright optional for pre-demo validation

**Test Coverage Priorities**:
1. **Services**: bookingService, subscriptionService (80%+ coverage)
2. **Utils**: validators, formatters, dateUtils (100% coverage)
3. **Components**: Critical user paths (booking flow, subscription)
4. **Store**: State mutations and side effects

**Test Structure**:
```javascript
tests/
├── unit/
│   ├── services/
│   │   ├── bookingService.test.js
│   │   └── validationService.test.js
│   └── utils/
│       ├── validators.test.js
│       └── formatters.test.js
└── components/
    ├── BookingFlow.test.jsx
    ├── SubscriptionCard.test.jsx
    └── LanguageToggle.test.jsx
```

**Best Practices**:
- Test user behavior, not implementation details
- Mock localStorage with `vitest.mock`
- Test both Arabic and English content
- Use `screen.getByRole` over `getByTestId`
- Test error states and edge cases

---

## 15. Development Workflow

### Recommended Approach

**Phase 1 - Foundation** (Days 1-2):
- Vite project setup + Tailwind configuration
- i18next setup with sample translations
- Routing structure with placeholder pages
- Theme configuration (colors, fonts)
- Bottom navigation component

**Phase 2 - Core UI** (Days 3-4):
- iOS-style component library (Button, Input, Card, etc.)
- Layout components (Header, Container)
- Mock data creation (Saudi names, cities)
- Language toggle implementation

**Phase 3 - Booking Feature** (Days 5-7):
- Booking form components
- Time slot picker
- Address form with validation
- Booking confirmation
- Storage integration

**Phase 4 - Subscription Feature** (Days 8-9):
- Subscription plan cards
- Recurring schedule picker
- Subscription dashboard
- Cancellation flow

**Phase 5 - Polish** (Days 10-11):
- Profile page
- My bookings history
- Loading states
- Error handling
- Animations and transitions

**Phase 6 - Testing & Deploy** (Days 12-13):
- Unit tests for critical paths
- Manual testing on mobile devices
- Performance optimization
- Render.com deployment
- Investor demo preparation

---

## Key Technical Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| RTL layout breaking on complex components | High | Test Arabic on every component during development |
| localStorage size limits | Medium | Implement data pruning (keep last 30 days of bookings) |
| iOS Safari-specific bugs | High | Test on real iOS devices early; use Safari dev tools |
| Performance on older devices | Medium | Set performance budgets; use Lighthouse CI |
| Arabic font rendering issues | Medium | Use web-safe Arabic fonts; test on various devices |
| Mock data feels unrealistic | Low | Use authentic Saudi names, addresses, and scenarios |

---

## Conclusion

This research establishes a solid technical foundation for rapid development of a demo-quality mobile web app. The chosen stack (React + Vite + Tailwind + i18next + Zustand) balances:

- **Speed**: Fast development with modern tooling
- **Quality**: Professional look and feel with iOS-style UI
- **Flexibility**: Easy to enhance or pivot based on investor feedback
- **Maintainability**: Clear structure and well-documented decisions

The frontend-only architecture with localStorage is appropriate for demo purposes and can be upgraded to a real backend (Firebase, Supabase, or custom API) without major refactoring due to the service layer abstraction.

**Next Phase**: Proceed to Phase 1 - Data modeling and contracts definition.
