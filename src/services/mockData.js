/**
 * MockDataService - Provides mock data for Saudi Arabia context
 */

class MockDataService {
  constructor() {
    // Saudi cities (major cities)
    this.cities = [
      { id: 1, nameAr: 'الرياض', nameEn: 'Riyadh' },
      { id: 2, nameAr: 'جدة', nameEn: 'Jeddah' },
      { id: 3, nameAr: 'مكة المكرمة', nameEn: 'Makkah' },
      { id: 4, nameAr: 'المدينة المنورة', nameEn: 'Madinah' },
      { id: 5, nameAr: 'الدمام', nameEn: 'Dammam' },
      { id: 6, nameAr: 'الخبر', nameEn: 'Khobar' },
      { id: 7, nameAr: 'الظهران', nameEn: 'Dhahran' },
      { id: 8, nameAr: 'الطائف', nameEn: 'Taif' },
      { id: 9, nameAr: 'بريدة', nameEn: 'Buraidah' },
      { id: 10, nameAr: 'تبوك', nameEn: 'Tabuk' },
      { id: 11, nameAr: 'أبها', nameEn: 'Abha' },
      { id: 12, nameAr: 'خميس مشيط', nameEn: 'Khamis Mushait' },
    ];

    // Saudi names (providers)
    this.providerNames = [
      { id: 1, nameAr: 'محمد العتيبي', nameEn: 'Mohammed Al-Otaibi' },
      { id: 2, nameAr: 'أحمد الغامدي', nameEn: 'Ahmed Al-Ghamdi' },
      { id: 3, nameAr: 'عبدالله القحطاني', nameEn: 'Abdullah Al-Qahtani' },
      { id: 4, nameAr: 'سعد الدوسري', nameEn: 'Saad Al-Dosari' },
      { id: 5, nameAr: 'فهد الشمري', nameEn: 'Fahad Al-Shammari' },
      { id: 6, nameAr: 'خالد الحربي', nameEn: 'Khaled Al-Harbi' },
      { id: 7, nameAr: 'سلطان العنزي', nameEn: 'Sultan Al-Anazi' },
      { id: 8, nameAr: 'ماجد الزهراني', nameEn: 'Majed Al-Zahrani' },
      { id: 9, nameAr: 'عمر السبيعي', nameEn: 'Omar Al-Subaie' },
      { id: 10, nameAr: 'طارق المطيري', nameEn: 'Tariq Al-Mutairi' },
      { id: 11, nameAr: 'ياسر الشهري', nameEn: 'Yaser Al-Shehri' },
      { id: 12, nameAr: 'نواف العمري', nameEn: 'Nawaf Al-Omari' },
      { id: 13, nameAr: 'بدر السهلي', nameEn: 'Badr Al-Sahli' },
      { id: 14, nameAr: 'رائد الجهني', nameEn: 'Raed Al-Jehani' },
      { id: 15, nameAr: 'وليد البقمي', nameEn: 'Waleed Al-Baqmi' },
      { id: 16, nameAr: 'علي الأحمدي', nameEn: 'Ali Al-Ahmadi' },
      { id: 17, nameAr: 'حسن العسيري', nameEn: 'Hassan Al-Asiri' },
      { id: 18, nameAr: 'عادل الرشيدي', nameEn: 'Adel Al-Rashidi' },
      { id: 19, nameAr: 'صالح البلوي', nameEn: 'Saleh Al-Balawi' },
      { id: 20, nameAr: 'فيصل الخالدي', nameEn: 'Faisal Al-Khalidi' },
    ];

    // Service types with pricing
    this.serviceTypes = [
      {
        id: 'standard',
        nameAr: 'عادي',
        nameEn: 'Standard',
        descriptionAr: 'غسيل خارجي للسيارة',
        descriptionEn: 'Exterior car wash',
        price: 50,
        duration: 30, // minutes
      },
      {
        id: 'premium',
        nameAr: 'مميز',
        nameEn: 'Premium',
        descriptionAr: 'غسيل خارجي وداخلي',
        descriptionEn: 'Exterior and interior wash',
        price: 80,
        duration: 60,
      },
      {
        id: 'deluxe',
        nameAr: 'فاخر',
        nameEn: 'Deluxe',
        descriptionAr: 'غسيل شامل مع تلميع',
        descriptionEn: 'Complete wash with polish',
        price: 120,
        duration: 90,
      },
    ];

    // Car makes
    this.carMakes = [
      'Toyota', 'Honda', 'Hyundai', 'Nissan', 'Ford',
      'Chevrolet', 'GMC', 'Lexus', 'Mercedes-Benz', 'BMW',
      'Audi', 'Volkswagen', 'Kia', 'Mazda', 'Mitsubishi',
    ];

    // Car colors
    this.carColors = [
      { nameAr: 'أبيض', nameEn: 'White' },
      { nameAr: 'أسود', nameEn: 'Black' },
      { nameAr: 'فضي', nameEn: 'Silver' },
      { nameAr: 'رمادي', nameEn: 'Gray' },
      { nameAr: 'أزرق', nameEn: 'Blue' },
      { nameAr: 'أحمر', nameEn: 'Red' },
      { nameAr: 'أخضر', nameEn: 'Green' },
      { nameAr: 'بني', nameEn: 'Brown' },
      { nameAr: 'ذهبي', nameEn: 'Gold' },
    ];
  }

  /**
   * Get all cities
   * @param {string} lang - Language ('ar' or 'en')
   * @returns {Array} Cities array
   */
  getCities(lang = 'ar') {
    return this.cities.map(city => ({
      id: city.id,
      name: lang === 'ar' ? city.nameAr : city.nameEn,
    }));
  }

  /**
   * Get random service provider
   * @param {string} lang - Language ('ar' or 'en')
   * @returns {Object} Provider object
   */
  getRandomProvider(lang = 'ar') {
    const provider = this.providerNames[Math.floor(Math.random() * this.providerNames.length)];
    return {
      id: provider.id,
      name: lang === 'ar' ? provider.nameAr : provider.nameEn,
      phone: this.generateSaudiPhone(),
      rating: (Math.random() * 1.5 + 3.5).toFixed(1), // 3.5-5.0
    };
  }

  /**
   * Generate random Saudi phone number
   * @returns {string} Phone number
   */
  generateSaudiPhone() {
    const prefixes = ['050', '053', '054', '055', '056', '058', '059'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
    return prefix + number;
  }

  /**
   * Get all service types
   * @param {string} lang - Language ('ar' or 'en')
   * @returns {Array} Service types array
   */
  getServiceTypes(lang = 'ar') {
    return this.serviceTypes.map(service => ({
      id: service.id,
      name: lang === 'ar' ? service.nameAr : service.nameEn,
      description: lang === 'ar' ? service.descriptionAr : service.descriptionEn,
      price: service.price,
      duration: service.duration,
    }));
  }

  /**
   * Get service type by ID
   * @param {string} id - Service type ID
   * @param {string} lang - Language ('ar' or 'en')
   * @returns {Object|null} Service type object
   */
  getServiceTypeById(id, lang = 'ar') {
    const service = this.serviceTypes.find(s => s.id === id);
    if (!service) return null;

    return {
      id: service.id,
      name: lang === 'ar' ? service.nameAr : service.nameEn,
      description: lang === 'ar' ? service.descriptionAr : service.descriptionEn,
      price: service.price,
      duration: service.duration,
    };
  }

  /**
   * Get car makes
   * @returns {Array} Car makes array
   */
  getCarMakes() {
    return [...this.carMakes];
  }

  /**
   * Get car colors
   * @param {string} lang - Language ('ar' or 'en')
   * @returns {Array} Car colors array
   */
  getCarColors(lang = 'ar') {
    return this.carColors.map(color => ({
      name: lang === 'ar' ? color.nameAr : color.nameEn,
    }));
  }

  /**
   * Generate available time slots for a date
   * @param {Date} date - Date to generate slots for
   * @returns {Array} Time slots array
   */
  generateTimeSlots(date) {
    const slots = [];
    const startHour = 8; // 8 AM
    const endHour = 20; // 8 PM
    
    for (let hour = startHour; hour < endHour; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00`;
      const isAvailable = Math.random() > 0.3; // 70% chance of availability
      
      slots.push({
        time,
        available: isAvailable,
      });
    }
    
    return slots;
  }

  /**
   * Generate mock booking ID
   * @returns {string} Booking ID
   */
  generateBookingId() {
    return 'BK' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5).toUpperCase();
  }
}

// Export singleton instance
export default new MockDataService();
