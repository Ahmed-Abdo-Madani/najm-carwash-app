# Feature Specification: Najm Car Wash Mobile Web App

**Feature Branch**: `001-najm-carwash-app`  
**Created**: November 9, 2025  
**Status**: Draft  
**Input**: User description: "create a mock up web app for a car-wash named 'Najm' , it should be mobile-view first , with a bottom nave & ui that look like ios , it should have localizaion added to swicth between arabic(default) / english  , the app have two main featuresthe are , requesting home car wash & getting a time reservation , second are subscription for weeky or monthly home car wash , populat it with saudi arabia names & info ,& its a react / vite web app , n18i for localiztion. & i want to host the app at render.com to demo it to investors"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - On-Demand Car Wash Booking (Priority: P1)

A Saudi Arabian customer needs their car washed at home. They open the Najm app on their mobile device, select their preferred language (Arabic or English), choose a one-time car wash service, select a convenient time slot, provide their home address in Riyadh, and confirm the booking. They receive confirmation with the assigned service provider's details.

**Why this priority**: This is the core value proposition - providing immediate car wash services at customer's location. Without this, the business has no primary revenue stream.

**Independent Test**: Can be fully tested by completing a single booking flow from app launch to confirmation screen and delivers immediate value by demonstrating the core service offering to investors.

**Acceptance Scenarios**:

1. **Given** a new user opens the app, **When** they select on-demand service and choose a time slot for today, **Then** they see available slots for their location
2. **Given** a user has selected a service and time, **When** they provide their address in Riyadh, **Then** the system calculates service availability and pricing
3. **Given** a user confirms their booking, **When** the payment is processed, **Then** they receive booking confirmation with service provider details
4. **Given** a booking is confirmed, **When** the user views their booking details, **Then** they see service time, address, provider name, and contact information

---

### User Story 2 - Language Selection and Navigation (Priority: P1)

A user accesses the Najm app and needs to choose their preferred language. The interface defaults to Arabic but provides an easy toggle to switch to English. All content, including service names, navigation labels, and form fields, updates immediately to reflect the selected language. The bottom navigation bar remains accessible throughout the app.

**Why this priority**: Language accessibility is critical for the Saudi market where both Arabic and English speakers are primary users. Without proper localization, the app excludes significant user segments.

**Independent Test**: Can be fully tested by navigating through all screens in both languages and verifying all text elements change correctly, demonstrating market readiness.

**Acceptance Scenarios**:

1. **Given** a user opens the app for the first time, **When** the app loads, **Then** it displays in Arabic by default
2. **Given** a user is viewing any screen, **When** they tap the language toggle, **Then** all interface text switches to the selected language immediately
3. **Given** a user has selected a language preference, **When** they close and reopen the app, **Then** their language choice persists
4. **Given** a user is navigating the app, **When** they tap any bottom navigation item, **Then** they navigate to the corresponding section with consistent styling

---

### User Story 3 - Subscription Management (Priority: P2)

A frequent customer wants to set up a recurring car wash service. They navigate to the subscription section, view available plans (weekly or monthly), select their preferred frequency, choose a recurring time slot, and subscribe. They can view their subscription status, upcoming scheduled washes, and modify or cancel their subscription.

**Why this priority**: Subscriptions provide predictable recurring revenue and customer loyalty, but the business can function with on-demand services alone initially.

**Independent Test**: Can be fully tested by completing a subscription purchase flow and viewing the subscription dashboard, demonstrating the revenue retention model to investors.

**Acceptance Scenarios**:

1. **Given** a user navigates to subscriptions, **When** they view available plans, **Then** they see weekly and monthly options with pricing and benefits
2. **Given** a user selects a subscription plan, **When** they choose their preferred recurring day and time, **Then** the system confirms availability for ongoing bookings
3. **Given** a user confirms a subscription, **When** payment is processed, **Then** they receive confirmation and see their subscription in the dashboard
4. **Given** a user has an active subscription, **When** they view their subscription details, **Then** they see next scheduled wash, total washes completed, and cancellation option

---

### User Story 4 - Profile and Address Management (Priority: P3)

A user wants to save their home address and vehicle details for faster future bookings. They access their profile, add their full name (Arabic and English), phone number with Saudi country code, multiple addresses (home, office), and vehicle information (make, model, color, license plate). They can set a default address and vehicle for quick bookings.

**Why this priority**: Profile management improves user experience and speeds up repeat bookings, but users can complete bookings without saved profiles.

**Independent Test**: Can be fully tested by creating a profile with saved addresses and using it for a quick booking, showing convenience features to investors.

**Acceptance Scenarios**:

1. **Given** a user accesses their profile, **When** they add their personal details, **Then** the system validates Saudi phone numbers and accepts Arabic/English names
2. **Given** a user adds multiple addresses, **When** they set one as default, **Then** this address auto-fills in booking forms
3. **Given** a user saves vehicle details, **When** they create a booking, **Then** they can select from saved vehicles instead of re-entering information
4. **Given** a user has saved profile data, **When** they book a service, **Then** the booking flow reduces to 2-3 steps instead of full form completion

---

### Edge Cases

- What happens when a user tries to book a time slot that becomes unavailable while they're filling out the form?
- How does the system handle users in cities outside major Saudi metropolitan areas where service may not be available?
- What happens when a user switches language mid-booking - does the form preserve entered data?
- How does the system handle subscription payments that fail on renewal dates?
- What happens when a user tries to book multiple services for the same time slot?
- How does the system handle Arabic text input in address fields that may include English street names?
- What happens when the app is accessed on a tablet or desktop browser instead of mobile?
- How does the system handle time slots during Saudi holidays or prayer times when services may be restricted?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display Arabic as the default language on first launch
- **FR-002**: System MUST allow users to toggle between Arabic and English languages at any time
- **FR-003**: System MUST persist language preference across user sessions
- **FR-004**: System MUST display all interface elements in the selected language including navigation labels, buttons, form fields, and content
- **FR-005**: Users MUST be able to view available on-demand car wash time slots for their selected date
- **FR-006**: Users MUST be able to select a specific time slot from available options
- **FR-007**: Users MUST be able to enter or select their service address within Saudi Arabia
- **FR-008**: System MUST display booking confirmation with service details after successful booking
- **FR-009**: Users MUST be able to view subscription plan options (weekly and monthly)
- **FR-010**: Users MUST be able to purchase a subscription plan with recurring service schedule
- **FR-011**: Users MUST be able to view their active subscription status and upcoming scheduled services
- **FR-012**: Users MUST be able to cancel their subscription
- **FR-013**: System MUST display a bottom navigation bar accessible from all main screens
- **FR-014**: System MUST provide mobile-optimized interface with touch-friendly controls
- **FR-015**: System MUST validate Saudi phone numbers (starting with +966)
- **FR-016**: System MUST support right-to-left (RTL) text direction for Arabic content
- **FR-017**: System MUST support left-to-right (LTR) text direction for English content
- **FR-018**: Users MUST be able to save multiple service addresses to their profile
- **FR-019**: Users MUST be able to save vehicle details (make, model, color, license plate)
- **FR-020**: System MUST populate mock data with authentic Saudi Arabian names, addresses, and cities
- **FR-021**: System MUST display pricing in Saudi Riyals (SAR)
- **FR-022**: System MUST prevent double-booking of the same time slot for the same user
- **FR-023**: System MUST provide visual feedback for all user interactions (button presses, form submissions)
- **FR-024**: System MUST handle network connectivity issues gracefully with appropriate user messaging

### Key Entities

- **User**: Represents a customer using the Najm service. Attributes include name (Arabic and English), phone number, email, language preference, saved addresses, and saved vehicles.

- **Service Address**: Represents a physical location where car wash services are delivered. Attributes include street address, district/neighborhood, city, postal code, address label (home/office), and coordinates for service area validation.

- **Booking**: Represents a single on-demand car wash appointment. Attributes include booking reference number, service date and time, service address, service type, customer details, service provider assignment, status (pending/confirmed/completed/cancelled), and pricing.

- **Subscription**: Represents a recurring car wash service plan. Attributes include subscription type (weekly/monthly), start date, recurring schedule (day of week, time), service address, payment details, status (active/paused/cancelled), and next scheduled service.

- **Service Slot**: Represents an available time window for service delivery. Attributes include date, time window, service area, availability status, and maximum concurrent bookings.

- **Service Provider**: Represents a car wash professional assigned to perform services. Attributes include name, phone number, rating, service area coverage, and availability schedule.

- **Vehicle**: Represents a customer's car to be washed. Attributes include make, model, year, color, license plate number, and special instructions.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete a car wash booking from app launch to confirmation in under 2 minutes
- **SC-002**: App displays and functions correctly on mobile devices with screens from 320px to 428px width
- **SC-003**: Language toggle switches all interface text within 500 milliseconds with no layout breaks
- **SC-004**: All interactive elements (buttons, form fields, navigation) are touch-friendly with minimum 44x44 pixel touch targets
- **SC-005**: App successfully demonstrates both on-demand and subscription flows to investors during demo presentations
- **SC-006**: Mock data includes at least 20 authentic Saudi names and 10 real Saudi cities for realistic demonstrations
- **SC-007**: Bottom navigation remains accessible and functional across all screens without scrolling
- **SC-008**: 90% of users can understand and navigate the interface in their preferred language without instructions
- **SC-009**: Subscription purchase flow completes in under 3 minutes from selection to confirmation
- **SC-010**: App loads and displays the home screen within 2 seconds on standard mobile networks

## Assumptions

- **Location Focus**: Service availability is limited to major Saudi cities (Riyadh, Jeddah, Dammam, Makkah, Madinah) for the demo version
- **Payment Integration**: Payment processing will be simulated/mocked for investor demo purposes
- **Authentication**: User authentication will use standard session-based approach with phone number verification
- **Service Provider Assignment**: Service provider matching will be automated based on availability and location
- **Data Persistence**: User data and bookings will be stored and persist across sessions
- **Mobile-First**: Primary optimization is for mobile viewport with graceful degradation on larger screens
- **Time Slots**: Standard service slots are hourly intervals between 8 AM and 8 PM Saudi time
- **Subscription Billing**: Subscription renewals are handled automatically on monthly/weekly basis
- **Demo Environment**: The demo app deployed to Render will use mock data and simulated backend responses
- **Browser Support**: App targets modern mobile browsers (Safari iOS 14+, Chrome Android 90+)
- **Offline Support**: App requires active internet connection; offline functionality is not included in MVP
- **Service Duration**: Standard car wash service duration is assumed to be 1-2 hours
- **Pricing Model**: Pricing is displayed but payment flow is simplified for demo purposes
