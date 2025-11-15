/**
 * Booking - Main booking flow page with multi-step form
 */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useBookingStore from '../store/bookingStore';
import useUIStore from '../store/uiStore';
import Button from '../components/common/Button';
import ServiceTypeSelector from '../components/booking/ServiceTypeSelector';
import TimeSlotPicker from '../components/booking/TimeSlotPicker';
import AddressForm from '../components/booking/AddressForm';
import VehicleForm from '../components/booking/VehicleForm';
import BookingConfirmation from '../components/booking/BookingConfirmation';
import { ROUTES } from '../utils/constants';

const Booking = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  
  const {
    formData,
    setFormData,
    updateAddress,
    updateVehicle,
    currentStep,
    nextStep,
    previousStep,
    createBooking,
    resetFormData,
  } = useBookingStore();

  const { showSuccess, showError } = useUIStore();

  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    // Reset form when component mounts
    return () => {
      if (currentStep === 5 && confirmedBooking) {
        resetFormData();
      }
    };
  }, []);

  const validateStep = () => {
    const newErrors = {};

    switch (currentStep) {
      case 1: // Service Type
        if (!formData.serviceType) {
          newErrors.serviceType = t('common.required');
        }
        break;

      case 2: // Date & Time
        if (!formData.date) {
          newErrors.date = t('common.required');
        }
        if (!formData.time) {
          newErrors.time = t('common.required');
        }
        break;

      case 3: // Address
        if (!formData.address.city) {
          newErrors.city = t('common.required');
        }
        if (!formData.address.district) {
          newErrors.district = t('common.required');
        }
        if (!formData.address.street) {
          newErrors.street = t('common.required');
        }
        break;

      case 4: // Vehicle
        if (!formData.vehicle.make) {
          newErrors.make = t('common.required');
        }
        if (!formData.vehicle.model) {
          newErrors.model = t('common.required');
        }
        if (!formData.vehicle.year) {
          newErrors.year = t('common.required');
        }
        if (!formData.vehicle.color) {
          newErrors.color = t('common.required');
        }
        if (!formData.vehicle.licensePlate) {
          newErrors.licensePlate = t('common.required');
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      nextStep();
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    previousStep();
    window.scrollTo(0, 0);
  };

  const handleConfirm = async () => {
    try {
      const booking = await createBooking(i18n.language);
      setConfirmedBooking(booking);
      nextStep();
      showSuccess(t('booking.messages.success'));
    } catch (error) {
      showError(t('booking.messages.failed'));
    }
  };

  const handleViewBookings = () => {
    navigate(ROUTES.MY_BOOKINGS);
    resetFormData();
  };

  const handleNewBooking = () => {
    resetFormData();
    navigate(ROUTES.HOME);
  };

  return (
    <div className="booking-page">
      {/* Progress Indicator */}
      {currentStep < 5 && (
        <div className="booking-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
          <div className="progress-text">
            {t('common.step', 'خطوة')} {currentStep} {t('common.of', 'من')} 4
          </div>
        </div>
      )}

      {/* Step Content */}
      <div className="booking-content">
        {currentStep === 1 && (
          <ServiceTypeSelector
            selected={formData.serviceType}
            onSelect={(serviceType) => setFormData({ serviceType })}
          />
        )}

        {currentStep === 2 && (
          <TimeSlotPicker
            selectedDate={formData.date}
            selectedTime={formData.time}
            onDateSelect={(date) => setFormData({ date })}
            onTimeSelect={(time) => setFormData({ time })}
          />
        )}

        {currentStep === 3 && (
          <AddressForm
            address={formData.address}
            onChange={updateAddress}
            errors={errors}
          />
        )}

        {currentStep === 4 && (
          <VehicleForm
            vehicle={formData.vehicle}
            onChange={updateVehicle}
            errors={errors}
          />
        )}

        {currentStep === 5 && (
          <BookingConfirmation booking={confirmedBooking} />
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="booking-actions">
        {currentStep < 5 && currentStep > 1 && (
          <Button variant="secondary" onClick={handleBack}>
            {t('common.back')}
          </Button>
        )}

        {currentStep < 4 && (
          <Button variant="primary" onClick={handleNext} fullWidth={currentStep === 1}>
            {t('common.next')}
          </Button>
        )}

        {currentStep === 4 && (
          <Button variant="primary" onClick={handleConfirm} fullWidth>
            {t('common.confirm')}
          </Button>
        )}

        {currentStep === 5 && (
          <>
            <Button variant="secondary" onClick={handleNewBooking}>
              {t('buttons.bookAgain', 'حجز جديد')}
            </Button>
            <Button variant="primary" onClick={handleViewBookings}>
              {t('navigation.myBookings')}
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default Booking;
