/**
 * TimeSlotPicker - Component for selecting date and time slot
 */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { generateDateOptions, formatDate, getRelativeDateLabel } from '../../utils/dateUtils';
import mockDataService from '../../services/mockData';
import Card from '../common/Card';
import Button from '../common/Button';

const TimeSlotPicker = ({ selectedDate, selectedTime, onDateSelect, onTimeSelect }) => {
  const { t, i18n } = useTranslation();
  const [availableSlots, setAvailableSlots] = useState([]);
  const dates = generateDateOptions(14);

  useEffect(() => {
    if (selectedDate) {
      const slots = mockDataService.generateTimeSlots(selectedDate);
      setAvailableSlots(slots);
    }
  }, [selectedDate]);

  return (
    <div className="time-slot-picker">
      <h2 className="section-title">{t('booking.timeSlot.title')}</h2>
      
      {/* Date Selection */}
      <div className="date-selector">
        <h3 className="subsection-title">{t('booking.timeSlot.date')}</h3>
        <div className="date-list">
          {dates.map((date) => {
            const isSelected = selectedDate && 
              date.toDateString() === selectedDate.toDateString();
            
            return (
              <Card
                key={date.toISOString()}
                className={`date-card ${isSelected ? 'selected' : ''}`}
                onClick={() => onDateSelect(date)}
                hoverable
              >
                <div className="date-label">
                  {getRelativeDateLabel(date, i18n.language)}
                </div>
                <div className="date-full">
                  {formatDate(date, 'MMM d', i18n.language)}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Time Slot Selection */}
      {selectedDate && (
        <div className="time-selector">
          <h3 className="subsection-title">{t('booking.timeSlot.time')}</h3>
          <div className="time-slots-grid">
            {availableSlots.map((slot) => {
              const isSelected = selectedTime === slot.time;
              const isDisabled = !slot.available;
              
              return (
                <Button
                  key={slot.time}
                  variant={isSelected ? 'primary' : 'secondary'}
                  disabled={isDisabled}
                  onClick={() => onTimeSelect(slot.time)}
                  className={`time-slot-button ${isDisabled ? 'opacity-40' : ''}`}
                >
                  {slot.time}
                </Button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeSlotPicker;
