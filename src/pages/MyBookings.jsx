/**
 * MyBookings - Page displaying user's booking history
 */

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useBookingStore from '../store/bookingStore';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { formatDate, formatTime } from '../utils/dateUtils';
import { formatPrice, formatBookingStatus } from '../utils/formatters';
import { ROUTES } from '../utils/constants';

const MyBookings = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { bookings, loadBookings } = useBookingStore();

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleNewBooking = () => {
    navigate(ROUTES.BOOKING);
  };

  if (bookings.length === 0) {
    return (
      <div className="my-bookings-page">
        <h1 className="page-title">{t('navigation.myBookings')}</h1>
        
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p className="empty-text">{t('booking.noBookings', 'لا توجد حجوزات بعد')}</p>
          <Button variant="primary" onClick={handleNewBooking}>
            {t('buttons.bookNow')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="my-bookings-page">
      <h1 className="page-title">{t('navigation.myBookings')}</h1>

      <div className="bookings-list">
        {bookings.map((booking) => (
          <Card key={booking.id} className="booking-card" hoverable>
            <div className="booking-header">
              <div className="booking-id">#{booking.id}</div>
              <div className={`booking-status status-${booking.status}`}>
                {formatBookingStatus(booking.status, i18n.language)}
              </div>
            </div>

            <div className="booking-details">
              <div className="booking-service">
                {booking.service?.name}
              </div>
              <div className="booking-datetime">
                📅 {formatDate(booking.date, 'PPP', i18n.language)} •{' '}
                {formatTime(booking.time, i18n.language)}
              </div>
              <div className="booking-vehicle">
                🚗 {booking.vehicle?.make} {booking.vehicle?.model}
              </div>
            </div>

            <div className="booking-footer">
              <div className="booking-price">
                {formatPrice(booking.service?.price, i18n.language)}
              </div>
              <Button 
                variant="secondary" 
                onClick={() => navigate(`${ROUTES.BOOKING}/${booking.id}`)}
              >
                {t('buttons.viewDetails')}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="bookings-actions">
        <Button variant="primary" onClick={handleNewBooking} fullWidth>
          {t('buttons.bookNow')}
        </Button>
      </div>
    </div>
  );
};

export default MyBookings;
