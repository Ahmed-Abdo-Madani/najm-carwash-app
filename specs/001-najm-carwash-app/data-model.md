# Data Model: Najm Car Wash Mobile Web App

**Date**: November 9, 2025  
**Feature**: 001-najm-carwash-app  
**Phase**: 1 - Data Modeling

## Overview

This document defines the data structures for the Najm car wash application. Since this is a frontend-only application using localStorage, these models represent the JSON structures stored client-side and the in-memory state managed by Zustand stores.

---

## 1. User Profile

Represents a customer using the Najm service.

### Schema

```typescript
interface UserProfile {
  id: string;                    // UUID
  createdAt: string;             // ISO 8601 timestamp
  
  // Personal Information
  nameArabic: string;            // e.g., "محمد بن عبدالله"
  nameEnglish: string;           // e.g., "Mohammed Abdullah"
  phoneNumber: string;           // Format: +966 5X XXX XXXX
  email?: string;                // Optional
  
  // Preferences
  languagePreference: 'ar' | 'en'; // Default: 'ar'
  
  // Saved Data
  savedAddresses: ServiceAddress[];
  savedVehicles: Vehicle[];
  defaultAddressId?: string;     // Reference to savedAddresses
  defaultVehicleId?: string;     // Reference to savedVehicles
}
```

### Validation Rules

- `nameArabic`: Required, 2-100 characters, Arabic characters only: `/^[\u0600-\u06FF\s]+$/`
- `nameEnglish`: Required, 2-100 characters, Latin characters only: `/^[a-zA-Z\s]+$/`
- `phoneNumber`: Required, must match Saudi format: `/^\+966 5[0-9] [0-9]{3} [0-9]{4}$/`
- `email`: Optional, valid email format
- `languagePreference`: Required, must be 'ar' or 'en'

### Storage

- **Key**: `najm_user_profile`
- **Location**: localStorage
- **Persistence**: Permanent until user clears data

### Example

```json
{
  "id": "usr_7f8d9c2e1a4b",
  "createdAt": "2025-11-09T10:30:00.000Z",
  "nameArabic": "محمد بن عبدالله الفهد",
  "nameEnglish": "Mohammed Abdullah Alfahd",
  "phoneNumber": "+966 50 123 4567",
  "email": "mohammed@example.com",
  "languagePreference": "ar",
  "savedAddresses": [...],
  "savedVehicles": [...],
  "defaultAddressId": "addr_abc123",
  "defaultVehicleId": "veh_xyz789"
}
```

---

## 2. Service Address

Represents a physical location where car wash services are delivered.

### Schema

```typescript
interface ServiceAddress {
  id: string;                    // UUID
  
  // Address Components
  label: string;                 // e.g., "Home", "Office", "منزل", "مكتب"
  streetAddressArabic: string;   // e.g., "شارع الملك فهد، حي السليمانية"
  streetAddressEnglish: string;  // e.g., "King Fahd Road, Al Sulaymaniyah"
  district: string;              // Neighborhood/District
  city: string;                  // City name
  postalCode?: string;           // Optional postal code
  
  // Metadata
  coordinates?: {                // Optional for future map integration
    lat: number;
    lng: number;
  };
  instructions?: string;         // Special delivery instructions
}
```

### Validation Rules

- `label`: Required, 2-50 characters
- `streetAddressArabic`: Required, 5-200 characters
- `streetAddressEnglish`: Required, 5-200 characters
- `city`: Required, must be one of supported cities
- `postalCode`: Optional, 5 digits if provided

### Supported Cities

```javascript
const SAUDI_CITIES = [
  'الرياض', 'Riyadh',
  'جدة', 'Jeddah',
  'الدمام', 'Dammam',
  'مكة المكرمة', 'Makkah',
  'المدينة المنورة', 'Madinah',
  'الطائف', 'Taif',
  'تبوك', 'Tabuk',
  'بريدة', 'Buraidah',
  'الخبر', 'Khobar',
  'نجران', 'Najran'
];
```

### Example

```json
{
  "id": "addr_abc123",
  "label": "منزل",
  "streetAddressArabic": "شارع الملك فهد، حي السليمانية",
  "streetAddressEnglish": "King Fahd Road, Al Sulaymaniyah District",
  "district": "السليمانية",
  "city": "الرياض",
  "postalCode": "12345",
  "coordinates": {
    "lat": 24.7136,
    "lng": 46.6753
  },
  "instructions": "البوابة الثانية - Second gate"
}
```

---

## 3. Vehicle

Represents a customer's car to be washed.

### Schema

```typescript
interface Vehicle {
  id: string;                    // UUID
  
  // Vehicle Details
  make: string;                  // e.g., "Toyota", "تويوتا"
  model: string;                 // e.g., "Camry", "كامري"
  year: number;                  // e.g., 2023
  color: string;                 // e.g., "White", "أبيض"
  licensePlate: string;          // Saudi plate format
  
  // Optional
  specialInstructions?: string;  // e.g., "Leather seats", "مقاعد جلدية"
}
```

### Validation Rules

- `make`: Required, 2-50 characters
- `model`: Required, 2-50 characters
- `year`: Required, between 1990 and current year + 1
- `color`: Required, 2-30 characters
- `licensePlate`: Required, Saudi plate format (letters + numbers)

### Common Saudi Vehicle Makes

```javascript
const VEHICLE_MAKES = [
  { ar: 'تويوتا', en: 'Toyota' },
  { ar: 'هيونداي', en: 'Hyundai' },
  { ar: 'نيسان', en: 'Nissan' },
  { ar: 'فورد', en: 'Ford' },
  { ar: 'شيفروليه', en: 'Chevrolet' },
  { ar: 'هوندا', en: 'Honda' },
  { ar: 'مرسيدس', en: 'Mercedes-Benz' },
  { ar: 'بي إم دبليو', en: 'BMW' },
  { ar: 'جي إم سي', en: 'GMC' }
];
```

### Example

```json
{
  "id": "veh_xyz789",
  "make": "تويوتا",
  "model": "كامري",
  "year": 2023,
  "color": "أبيض",
  "licensePlate": "أ ب ج ١٢٣٤",
  "specialInstructions": "مقاعد جلدية - حساسة للماء"
}
```

---

## 4. Booking

Represents a single on-demand car wash appointment.

### Schema

```typescript
interface Booking {
  id: string;                    // UUID with "BKG-" prefix
  bookingNumber: string;         // Human-readable: "BKG-20251109-001"
  createdAt: string;             // ISO 8601 timestamp
  
  // Service Details
  serviceType: 'standard' | 'premium' | 'deluxe';
  serviceDate: string;           // ISO 8601 date
  serviceTime: string;           // 24-hour format: "14:00"
  duration: number;              // Minutes (default: 90)
  
  // Customer & Location
  customerName: string;          // From user profile
  phoneNumber: string;           // From user profile
  serviceAddress: ServiceAddress;
  vehicle: Vehicle;
  
  // Service Provider
  serviceProvider: {
    id: string;
    nameArabic: string;
    nameEnglish: string;
    phoneNumber: string;
    rating: number;              // 0-5
    photoUrl?: string;
  };
  
  // Pricing
  price: number;                 // In SAR
  currency: 'SAR';
  
  // Status
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  
  // Optional
  notes?: string;                // Customer notes
  cancellationReason?: string;   // If cancelled
}
```

### Status Flow

```
pending → confirmed → in_progress → completed
    ↓
cancelled
```

### Validation Rules

- `serviceType`: Required, one of ['standard', 'premium', 'deluxe']
- `serviceDate`: Required, must be today or future date
- `serviceTime`: Required, between 08:00 and 20:00
- `price`: Required, positive number
- `status`: Required, one of defined statuses

### Service Types & Pricing

```javascript
const SERVICE_TYPES = {
  standard: {
    nameAr: 'غسيل عادي',
    nameEn: 'Standard Wash',
    price: 50,
    duration: 60,
    features: ['Exterior wash', 'Interior vacuum', 'Tire shine']
  },
  premium: {
    nameAr: 'غسيل مميز',
    nameEn: 'Premium Wash',
    price: 80,
    duration: 90,
    features: ['Standard + Interior wipe', 'Dashboard polish', 'Window cleaning']
  },
  deluxe: {
    nameAr: 'غسيل فاخر',
    nameEn: 'Deluxe Wash',
    price: 120,
    duration: 120,
    features: ['Premium + Wax', 'Engine cleaning', 'Leather treatment']
  }
};
```

### Example

```json
{
  "id": "bkg_7a8b9c0d",
  "bookingNumber": "BKG-20251109-001",
  "createdAt": "2025-11-09T10:45:00.000Z",
  "serviceType": "premium",
  "serviceDate": "2025-11-10",
  "serviceTime": "14:00",
  "duration": 90,
  "customerName": "محمد بن عبدالله الفهد",
  "phoneNumber": "+966 50 123 4567",
  "serviceAddress": { ... },
  "vehicle": { ... },
  "serviceProvider": {
    "id": "sp_001",
    "nameArabic": "أحمد العتيبي",
    "nameEnglish": "Ahmed Alotaibi",
    "phoneNumber": "+966 55 987 6543",
    "rating": 4.8,
    "photoUrl": "/assets/providers/ahmed.jpg"
  },
  "price": 80,
  "currency": "SAR",
  "status": "confirmed",
  "notes": "الرجاء الوصول في الوقت المحدد"
}
```

---

## 5. Subscription

Represents a recurring car wash service plan.

### Schema

```typescript
interface Subscription {
  id: string;                    // UUID with "SUB-" prefix
  subscriptionNumber: string;    // Human-readable: "SUB-20251109-001"
  createdAt: string;             // ISO 8601 timestamp
  
  // Plan Details
  planType: 'weekly' | 'monthly';
  serviceType: 'standard' | 'premium' | 'deluxe';
  
  // Schedule
  recurringDay: string;          // 'monday' | 'tuesday' | ... for weekly
  recurringDayOfMonth?: number;  // 1-28 for monthly
  recurringTime: string;         // 24-hour format: "10:00"
  
  // Start/End
  startDate: string;             // ISO 8601 date
  endDate?: string;              // Optional, null if active
  
  // Customer & Location
  customerName: string;
  phoneNumber: string;
  serviceAddress: ServiceAddress;
  vehicle: Vehicle;
  
  // Pricing
  pricePerService: number;       // In SAR
  totalPrice: number;            // Monthly/weekly total
  currency: 'SAR';
  
  // Status
  status: 'active' | 'paused' | 'cancelled';
  
  // Tracking
  servicesCompleted: number;     // Count of completed washes
  nextScheduledDate: string;     // ISO 8601 date
  
  // Payment (Mock)
  paymentMethod: 'credit_card' | 'debit_card' | 'apple_pay';
  lastPaymentDate?: string;
  nextPaymentDate: string;
  
  // Optional
  pauseReason?: string;
  cancellationReason?: string;
  cancellationDate?: string;
}
```

### Plan Types & Pricing

```javascript
const SUBSCRIPTION_PLANS = {
  weekly: {
    standard: {
      nameAr: 'اشتراك أسبوعي - عادي',
      nameEn: 'Weekly Standard',
      pricePerService: 45,        // 10% discount
      totalPrice: 180,            // 4 washes/month
      billingCycle: 'monthly'
    },
    premium: {
      nameAr: 'اشتراك أسبوعي - مميز',
      nameEn: 'Weekly Premium',
      pricePerService: 72,
      totalPrice: 288,
      billingCycle: 'monthly'
    },
    deluxe: {
      nameAr: 'اشتراك أسبوعي - فاخر',
      nameEn: 'Weekly Deluxe',
      pricePerService: 108,
      totalPrice: 432,
      billingCycle: 'monthly'
    }
  },
  monthly: {
    standard: {
      nameAr: 'اشتراك شهري - عادي',
      nameEn: 'Monthly Standard',
      pricePerService: 40,         // 20% discount
      totalPrice: 160,             // 4 washes/month
      billingCycle: 'monthly'
    },
    premium: {
      nameAr: 'اشتراك شهري - مميز',
      nameEn: 'Monthly Premium',
      pricePerService: 64,
      totalPrice: 256,
      billingCycle: 'monthly'
    },
    deluxe: {
      nameAr: 'اشتراك شهري - فاخر',
      nameEn: 'Monthly Deluxe',
      pricePerService: 96,
      totalPrice: 384,
      billingCycle: 'monthly'
    }
  }
};
```

### Validation Rules

- `planType`: Required, 'weekly' or 'monthly'
- `recurringDay`: Required for weekly, one of weekday names
- `recurringDayOfMonth`: Required for monthly, 1-28
- `recurringTime`: Required, between 08:00 and 20:00
- `startDate`: Required, today or future date
- `status`: Required, one of defined statuses

### Example

```json
{
  "id": "sub_9f8e7d6c",
  "subscriptionNumber": "SUB-20251109-001",
  "createdAt": "2025-11-09T11:00:00.000Z",
  "planType": "weekly",
  "serviceType": "premium",
  "recurringDay": "saturday",
  "recurringTime": "10:00",
  "startDate": "2025-11-16",
  "endDate": null,
  "customerName": "محمد بن عبدالله الفهد",
  "phoneNumber": "+966 50 123 4567",
  "serviceAddress": { ... },
  "vehicle": { ... },
  "pricePerService": 72,
  "totalPrice": 288,
  "currency": "SAR",
  "status": "active",
  "servicesCompleted": 3,
  "nextScheduledDate": "2025-11-16",
  "paymentMethod": "credit_card",
  "lastPaymentDate": "2025-11-01",
  "nextPaymentDate": "2025-12-01"
}
```

---

## 6. Service Slot

Represents an available time window for service delivery.

### Schema

```typescript
interface ServiceSlot {
  id: string;
  date: string;                  // ISO 8601 date
  time: string;                  // 24-hour format: "14:00"
  endTime: string;               // 24-hour format: "15:00"
  city: string;                  // City availability
  available: boolean;            // Slot availability
  maxBookings: number;           // Concurrent capacity
  currentBookings: number;       // Current bookings
}
```

### Time Slots Configuration

```javascript
const TIME_SLOTS = [
  { time: '08:00', endTime: '09:00' },
  { time: '09:00', endTime: '10:00' },
  { time: '10:00', endTime: '11:00' },
  { time: '11:00', endTime: '12:00' },
  { time: '12:00', endTime: '13:00' },
  { time: '13:00', endTime: '14:00' },
  { time: '14:00', endTime: '15:00' },
  { time: '15:00', endTime: '16:00' },
  { time: '16:00', endTime: '17:00' },
  { time: '17:00', endTime: '18:00' },
  { time: '18:00', endTime: '19:00' },
  { time: '19:00', endTime: '20:00' }
];
```

### Example

```json
{
  "id": "slot_20251110_1400_riyadh",
  "date": "2025-11-10",
  "time": "14:00",
  "endTime": "15:00",
  "city": "الرياض",
  "available": true,
  "maxBookings": 10,
  "currentBookings": 3
}
```

---

## 7. Service Provider

Represents a car wash professional assigned to perform services.

### Schema

```typescript
interface ServiceProvider {
  id: string;
  nameArabic: string;
  nameEnglish: string;
  phoneNumber: string;
  rating: number;                // 0-5, one decimal
  totalReviews: number;
  photoUrl?: string;
  
  // Service Areas
  serviceAreas: string[];        // Array of city names
  
  // Availability
  availableDays: string[];       // ['monday', 'tuesday', ...]
  availableSlots: string[];      // ['08:00', '09:00', ...]
  
  // Stats
  completedServices: number;
  memberSince: string;           // ISO 8601 date
}
```

### Example

```json
{
  "id": "sp_001",
  "nameArabic": "أحمد العتيبي",
  "nameEnglish": "Ahmed Alotaibi",
  "phoneNumber": "+966 55 987 6543",
  "rating": 4.8,
  "totalReviews": 247,
  "photoUrl": "/assets/providers/ahmed.jpg",
  "serviceAreas": ["الرياض", "الخبر"],
  "availableDays": ["saturday", "sunday", "monday", "tuesday", "wednesday"],
  "availableSlots": ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
  "completedServices": 1543,
  "memberSince": "2023-01-15"
}
```

---

## 8. UI State

Represents transient UI state (not persisted).

### Schema

```typescript
interface UIState {
  // Modals
  isBookingModalOpen: boolean;
  isSubscriptionModalOpen: boolean;
  isProfileModalOpen: boolean;
  
  // Loading States
  isLoadingBooking: boolean;
  isLoadingSubscription: boolean;
  isLoadingProfile: boolean;
  
  // Toast Notifications
  toast: {
    show: boolean;
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
    duration: number;            // milliseconds
  } | null;
  
  // Current Flow State
  currentBookingStep: 1 | 2 | 3 | 4;  // Multi-step booking
  currentSubscriptionStep: 1 | 2 | 3;
}
```

---

## Data Relationships

```mermaid
graph TD
    User[UserProfile] --> |has many| Address[ServiceAddress]
    User --> |has many| Vehicle[Vehicle]
    User --> |has many| Booking[Booking]
    User --> |has one| Subscription[Subscription]
    
    Booking --> |references| Address
    Booking --> |references| Vehicle
    Booking --> |assigned to| Provider[ServiceProvider]
    Booking --> |occupies| Slot[ServiceSlot]
    
    Subscription --> |references| Address
    Subscription --> |references| Vehicle
```

---

## Storage Strategy

### localStorage Keys

```javascript
const STORAGE_KEYS = {
  USER_PROFILE: 'najm_user_profile',
  LANGUAGE: 'najm_language_preference',
  BOOKINGS: 'najm_bookings',
  SUBSCRIPTION: 'najm_subscription',
  
  // Version for migration
  STORAGE_VERSION: 'najm_storage_version'
};
```

### Storage Limits

- **localStorage limit**: 5-10MB per domain
- **Estimated usage**:
  - User profile: ~2KB
  - 30 bookings: ~60KB
  - 1 subscription: ~2KB
  - **Total**: <100KB (well under limit)

### Data Pruning Strategy

Keep only recent data to prevent storage bloat:
- Bookings: Last 90 days
- Completed bookings: Last 50 records
- Old bookings archived to "history" (compressed)

---

## Mock Data Generation

For demo purposes, generate realistic Saudi Arabian data:

### Service Providers (10 mock profiles)

```javascript
const MOCK_PROVIDERS = [
  { nameAr: 'أحمد العتيبي', nameEn: 'Ahmed Alotaibi' },
  { nameAr: 'محمد الغامدي', nameEn: 'Mohammed Alghamdi' },
  { nameAr: 'خالد الدوسري', nameEn: 'Khaled Aldosari' },
  { nameAr: 'فهد القحطاني', nameEn: 'Fahd Alqahtani' },
  { nameAr: 'عبدالله المطيري', nameEn: 'Abdullah Almutairi' },
  { nameAr: 'سعد الشمري', nameEn: 'Saad Alshammari' },
  { nameAr: 'ناصر العمري', nameEn: 'Nasser Alomari' },
  { nameAr: 'عمر الزهراني', nameEn: 'Omar Alzahrani' },
  { nameAr: 'يوسف الحربي', nameEn: 'Yousef Alharbi' },
  { nameAr: 'سلطان السبيعي', nameEn: 'Sultan Alsubaie' }
];
```

### Sample Addresses (Riyadh)

```javascript
const RIYADH_ADDRESSES = [
  {
    districtAr: 'السليمانية',
    districtEn: 'Al Sulaymaniyah',
    streetAr: 'شارع الملك فهد',
    streetEn: 'King Fahd Road'
  },
  {
    districtAr: 'العليا',
    districtEn: 'Al Olaya',
    streetAr: 'طريق الملك عبدالعزيز',
    streetEn: 'King Abdulaziz Road'
  },
  // ... more districts
];
```

---

## Validation Summary

All data models include:
- ✅ Unique identifiers
- ✅ Timestamps for tracking
- ✅ Bilingual support (Arabic/English)
- ✅ Saudi-specific formats (phone, addresses)
- ✅ Clear validation rules
- ✅ Realistic mock data
- ✅ State transitions documented

**Next Phase**: Generate API contracts and quickstart guide.
