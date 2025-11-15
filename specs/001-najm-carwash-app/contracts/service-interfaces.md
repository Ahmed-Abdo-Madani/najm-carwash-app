# Service Interfaces Contract

**Version**: 1.0.0  
**Date**: November 9, 2025  
**Feature**: Najm Car Wash Mobile Web App

## Overview

This document defines the service layer interfaces for the Najm car wash application. Since this is a frontend-only application, these contracts represent the internal service APIs that abstract data operations and business logic. These interfaces could be easily adapted to call real backend APIs in the future.

---

## 1. BookingService Interface

Handles all booking-related operations.

### Methods

#### `getAvailableSlots(date: string, city: string): Promise<ServiceSlot[]>`

Retrieves available time slots for a given date and city.

**Parameters**:
- `date`: ISO 8601 date string (e.g., "2025-11-10")
- `city`: City name in Arabic or English

**Returns**: Array of available `ServiceSlot` objects

**Business Logic**:
- Filter slots by date and city
- Exclude past time slots for today
- Sort by time (ascending)
- Mark unavailable if `currentBookings >= maxBookings`

**Example**:
```javascript
const slots = await bookingService.getAvailableSlots('2025-11-10', 'الرياض');
// Returns: [{ time: '14:00', available: true, ... }, ...]
```

---

#### `createBooking(bookingData: CreateBookingDTO): Promise<Booking>`

Creates a new car wash booking.

**Parameters**:
```typescript
interface CreateBookingDTO {
  serviceType: 'standard' | 'premium' | 'deluxe';
  serviceDate: string;           // ISO date
  serviceTime: string;           // 24-hour format
  serviceAddressId?: string;     // If using saved address
  serviceAddress?: ServiceAddress; // If new address
  vehicleId?: string;            // If using saved vehicle
  vehicle?: Vehicle;             // If new vehicle
  notes?: string;
}
```

**Returns**: Complete `Booking` object

**Business Logic**:
- Validate slot availability
- Generate unique booking number
- Assign random service provider from available pool
- Calculate pricing based on service type
- Set status to 'confirmed'
- Save to localStorage
- Return booking confirmation

**Validation**:
- Date must be today or future
- Time slot must be available
- Address must be complete
- Vehicle must be valid

**Example**:
```javascript
const booking = await bookingService.createBooking({
  serviceType: 'premium',
  serviceDate: '2025-11-10',
  serviceTime: '14:00',
  serviceAddressId: 'addr_abc123',
  vehicleId: 'veh_xyz789'
});
```

---

#### `getBookings(): Promise<Booking[]>`

Retrieves all user bookings.

**Returns**: Array of `Booking` objects, sorted by date (descending)

**Business Logic**:
- Load from localStorage
- Sort by creation date (newest first)
- Filter out cancelled bookings older than 90 days

---

#### `getBookingById(id: string): Promise<Booking | null>`

Retrieves a specific booking by ID.

**Parameters**:
- `id`: Booking ID

**Returns**: `Booking` object or `null` if not found

---

#### `cancelBooking(id: string, reason: string): Promise<Booking>`

Cancels an existing booking.

**Parameters**:
- `id`: Booking ID
- `reason`: Cancellation reason

**Returns**: Updated `Booking` object with status 'cancelled'

**Business Logic**:
- Validate booking exists
- Check if booking is cancellable (not completed)
- Update status to 'cancelled'
- Record cancellation reason
- Free up the time slot
- Save changes

**Validation**:
- Cannot cancel completed bookings
- Cannot cancel bookings in the past

---

#### `getUpcomingBookings(): Promise<Booking[]>`

Retrieves only upcoming/active bookings.

**Returns**: Array of bookings with status 'pending' or 'confirmed' and future dates

**Business Logic**:
- Filter by status and date
- Sort by service date (ascending)

---

## 2. SubscriptionService Interface

Handles subscription-related operations.

### Methods

#### `getSubscriptionPlans(): SubscriptionPlan[]`

Retrieves all available subscription plans.

**Returns**: Array of subscription plan configurations

**Example**:
```javascript
const plans = subscriptionService.getSubscriptionPlans();
// Returns: [{ planType: 'weekly', serviceType: 'standard', price: 180, ... }, ...]
```

---

#### `createSubscription(subscriptionData: CreateSubscriptionDTO): Promise<Subscription>`

Creates a new subscription.

**Parameters**:
```typescript
interface CreateSubscriptionDTO {
  planType: 'weekly' | 'monthly';
  serviceType: 'standard' | 'premium' | 'deluxe';
  recurringDay: string;          // 'monday', 'tuesday', etc.
  recurringDayOfMonth?: number;  // 1-28 for monthly
  recurringTime: string;         // 24-hour format
  startDate: string;             // ISO date
  serviceAddressId?: string;
  serviceAddress?: ServiceAddress;
  vehicleId?: string;
  vehicle?: Vehicle;
  paymentMethod: 'credit_card' | 'debit_card' | 'apple_pay';
}
```

**Returns**: Complete `Subscription` object

**Business Logic**:
- Validate plan configuration
- Calculate pricing based on plan type and service type
- Generate subscription number
- Calculate next scheduled date
- Calculate next payment date
- Set status to 'active'
- Save to localStorage

**Validation**:
- Start date must be today or future
- Recurring time must be valid
- Only one active subscription allowed per user

---

#### `getActiveSubscription(): Promise<Subscription | null>`

Retrieves the user's active subscription.

**Returns**: `Subscription` object or `null` if none active

**Business Logic**:
- Load from localStorage
- Return only if status is 'active'

---

#### `pauseSubscription(id: string, reason: string): Promise<Subscription>`

Pauses an active subscription.

**Parameters**:
- `id`: Subscription ID
- `reason`: Pause reason

**Returns**: Updated `Subscription` with status 'paused'

**Business Logic**:
- Update status to 'paused'
- Record pause reason
- Do not schedule next service
- Keep payment schedule active (or pause billing)

---

#### `resumeSubscription(id: string): Promise<Subscription>`

Resumes a paused subscription.

**Parameters**:
- `id`: Subscription ID

**Returns**: Updated `Subscription` with status 'active'

**Business Logic**:
- Update status to 'active'
- Calculate next scheduled date from today
- Resume billing schedule

---

#### `cancelSubscription(id: string, reason: string): Promise<Subscription>`

Cancels a subscription.

**Parameters**:
- `id`: Subscription ID
- `reason`: Cancellation reason

**Returns**: Updated `Subscription` with status 'cancelled'

**Business Logic**:
- Update status to 'cancelled'
- Record cancellation reason and date
- Set end date to today
- Stop future charges

---

#### `updateSubscriptionSchedule(id: string, schedule: UpdateScheduleDTO): Promise<Subscription>`

Updates recurring schedule for a subscription.

**Parameters**:
```typescript
interface UpdateScheduleDTO {
  recurringDay?: string;
  recurringDayOfMonth?: number;
  recurringTime?: string;
}
```

**Returns**: Updated `Subscription` object

**Business Logic**:
- Validate new schedule
- Update schedule fields
- Recalculate next scheduled date

---

## 3. UserService Interface

Handles user profile and preferences.

### Methods

#### `getUserProfile(): Promise<UserProfile | null>`

Retrieves the current user profile.

**Returns**: `UserProfile` object or `null` if not exists

**Business Logic**:
- Load from localStorage
- Return parsed profile

---

#### `createOrUpdateProfile(profileData: UserProfileDTO): Promise<UserProfile>`

Creates or updates user profile.

**Parameters**:
```typescript
interface UserProfileDTO {
  nameArabic: string;
  nameEnglish: string;
  phoneNumber: string;
  email?: string;
  languagePreference: 'ar' | 'en';
}
```

**Returns**: Updated `UserProfile` object

**Business Logic**:
- Validate all fields
- Generate ID if new user
- Save to localStorage
- Return updated profile

**Validation**:
- Name fields must match language regex
- Phone number must match Saudi format
- Email must be valid format if provided

---

#### `addSavedAddress(address: ServiceAddress): Promise<UserProfile>`

Adds an address to saved addresses.

**Parameters**: `ServiceAddress` object (without ID)

**Returns**: Updated `UserProfile` with new address

**Business Logic**:
- Generate address ID
- Add to savedAddresses array
- Save profile
- Return updated profile

---

#### `removeSavedAddress(addressId: string): Promise<UserProfile>`

Removes a saved address.

**Parameters**: Address ID

**Returns**: Updated `UserProfile`

**Business Logic**:
- Remove address from array
- Update defaultAddressId if it was the default
- Save profile

---

#### `setDefaultAddress(addressId: string): Promise<UserProfile>`

Sets an address as default.

**Parameters**: Address ID

**Returns**: Updated `UserProfile`

---

#### `addSavedVehicle(vehicle: Vehicle): Promise<UserProfile>`

Adds a vehicle to saved vehicles.

**Parameters**: `Vehicle` object (without ID)

**Returns**: Updated `UserProfile` with new vehicle

---

#### `removeSavedVehicle(vehicleId: string): Promise<UserProfile>`

Removes a saved vehicle.

**Parameters**: Vehicle ID

**Returns**: Updated `UserProfile`

---

#### `setDefaultVehicle(vehicleId: string): Promise<UserProfile>`

Sets a vehicle as default.

**Parameters**: Vehicle ID

**Returns**: Updated `UserProfile`

---

#### `updateLanguagePreference(language: 'ar' | 'en'): Promise<UserProfile>`

Updates user language preference.

**Parameters**: Language code ('ar' or 'en')

**Returns**: Updated `UserProfile`

**Business Logic**:
- Update languagePreference field
- Save to localStorage
- Trigger i18n language change

---

## 4. StorageService Interface

Low-level storage abstraction for localStorage operations.

### Methods

#### `get<T>(key: string): T | null`

Retrieves and parses data from localStorage.

**Parameters**: Storage key

**Returns**: Parsed data or `null` if not found

**Error Handling**:
- Catch JSON parse errors
- Return null on errors
- Log errors to console (dev mode)

---

#### `set<T>(key: string, value: T): void`

Saves data to localStorage.

**Parameters**:
- `key`: Storage key
- `value`: Data to store (will be JSON stringified)

**Error Handling**:
- Catch quota exceeded errors
- Implement data pruning if quota exceeded

---

#### `remove(key: string): void`

Removes data from localStorage.

**Parameters**: Storage key

---

#### `clear(): void`

Clears all app data from localStorage.

**Business Logic**:
- Remove all keys starting with 'najm_'
- Preserve language preference

---

## 5. ValidationService Interface

Handles all data validation logic.

### Methods

#### `validatePhoneNumber(phone: string): boolean`

Validates Saudi phone number format.

**Pattern**: `^\+966 5[0-9] [0-9]{3} [0-9]{4}$`

**Example Valid**: `+966 50 123 4567`

---

#### `validateEmail(email: string): boolean`

Validates email format.

**Pattern**: Standard email regex

---

#### `validateArabicText(text: string): boolean`

Validates Arabic characters.

**Pattern**: `^[\u0600-\u06FF\s]+$`

---

#### `validateEnglishText(text: string): boolean`

Validates Latin characters.

**Pattern**: `^[a-zA-Z\s]+$`

---

#### `validateDate(date: string, allowPast: boolean = false): boolean`

Validates date is in correct format and optionally checks if future date.

**Parameters**:
- `date`: ISO date string
- `allowPast`: Whether past dates are valid

**Returns**: `true` if valid

---

#### `validateTimeSlot(time: string): boolean`

Validates time is in correct format and within operating hours (08:00 - 20:00).

**Pattern**: `^([01][0-9]|2[0-3]):[0-5][0-9]$`

---

## 6. MockDataService Interface

Generates and manages mock data for demo purposes.

### Methods

#### `generateServiceProviders(): ServiceProvider[]`

Generates array of mock service providers with Saudi names.

**Returns**: 10 service provider objects

---

#### `generateAvailableSlots(date: string, city: string): ServiceSlot[]`

Generates available time slots for a date and city.

**Returns**: Array of time slots with random availability

---

#### `getRandomProvider(city: string): ServiceProvider`

Returns a random service provider for a given city.

**Parameters**: City name

**Returns**: Random provider from those serving the city

---

#### `getMockCities(): string[]`

Returns list of supported Saudi cities (Arabic and English).

**Returns**: Array of city names

---

## Service Dependencies

```
BookingService
  ├── depends on → StorageService
  ├── depends on → ValidationService
  ├── depends on → MockDataService
  └── depends on → UserService (for profile data)

SubscriptionService
  ├── depends on → StorageService
  ├── depends on → ValidationService
  └── depends on → UserService

UserService
  ├── depends on → StorageService
  └── depends on → ValidationService

MockDataService (no dependencies)
StorageService (no dependencies)
ValidationService (no dependencies)
```

---

## Error Handling

All service methods should handle errors consistently:

```typescript
interface ServiceError {
  code: string;              // Error code (e.g., 'SLOT_UNAVAILABLE')
  messageEn: string;         // English error message
  messageAr: string;         // Arabic error message
  details?: any;             // Additional error details
}
```

**Common Error Codes**:
- `VALIDATION_ERROR`: Input validation failed
- `NOT_FOUND`: Requested resource not found
- `ALREADY_EXISTS`: Resource already exists
- `SLOT_UNAVAILABLE`: Time slot is not available
- `STORAGE_ERROR`: localStorage operation failed
- `QUOTA_EXCEEDED`: localStorage quota exceeded

---

## Future Backend Integration

These interfaces are designed to be easily adaptable to call real backend APIs:

1. **Replace mock implementations** with HTTP calls (fetch/axios)
2. **Update return types** from Promise to async/await with API responses
3. **Add authentication** headers (JWT tokens)
4. **Implement retry logic** for network failures
5. **Add caching layer** (React Query or SWR)

**Example Migration**:

```javascript
// Current (mock)
async createBooking(data) {
  const booking = { ...data, id: uuid() };
  storageService.set('najm_bookings', [...existing, booking]);
  return booking;
}

// Future (real API)
async createBooking(data) {
  const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}
```

---

## Testing Contracts

Each service should have comprehensive unit tests covering:

- ✅ Happy path scenarios
- ✅ Validation errors
- ✅ Edge cases (empty data, boundaries)
- ✅ Error handling
- ✅ State mutations

**Example Test Structure**:

```javascript
describe('BookingService', () => {
  describe('createBooking', () => {
    it('should create booking with valid data');
    it('should reject past dates');
    it('should reject unavailable slots');
    it('should generate unique booking number');
  });
  
  describe('cancelBooking', () => {
    it('should cancel pending booking');
    it('should reject cancelling completed booking');
  });
});
```

---

**Version**: 1.0.0  
**Status**: Ready for Implementation  
**Next Step**: Create quickstart guide with setup instructions
