/**
 * BookingConfirmation - Component showing booking summary and confirmation
 */

import { useTranslation } from 'react-i18next';
import Card from '../common/Card';
import { formatDate, formatTime } from '../../utils/dateUtils';
import { formatPrice, formatAddress, formatVehicle } from '../../utils/formatters';

const BookingConfirmation = ({ booking }) => {
  const { t, i18n } = useTranslation();

  if (!booking) return null;

  return (
    <div className="booking-confirmation">
      <div className="confirmation-icon">✓</div>
      <h2 className="confirmation-title">{t('booking.messages.success')}</h2>
      <p className="confirmation-id">#{booking.id}</p>

      <Card className="confirmation-details">
        <div className="detail-row">
          <span className="detail-label">{t('booking.summary.service')}</span>
          <span className="detail-value">{booking.service?.name}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">{t('booking.summary.date')}</span>
          <span className="detail-value">
            {formatDate(booking.date, 'PPP', i18n.language)}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">{t('booking.summary.time')}</span>
          <span className="detail-value">
            {formatTime(booking.time, i18n.language)}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">{t('booking.summary.address')}</span>
          <span className="detail-value">
            {formatAddress(booking.address, i18n.language)}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">{t('booking.summary.vehicle')}</span>
          <span className="detail-value">
            {formatVehicle(booking.vehicle, i18n.language)}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">{t('booking.summary.price')}</span>
          <span className="detail-value price">
            {formatPrice(booking.service?.price, i18n.language)}
          </span>
        </div>
      </Card>

      <Card className="provider-details">
        <h3 className="provider-title">{t('booking.summary.provider')}</h3>
        <div className="provider-info">
          <div className="provider-name">{booking.provider?.name}</div>
          <div className="provider-phone">
            📞 {booking.provider?.phone}
          </div>
          <div className="provider-rating">
            ⭐ {booking.provider?.rating}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BookingConfirmation;
