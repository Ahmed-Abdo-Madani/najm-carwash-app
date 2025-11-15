/**
 * VehicleForm - Component for entering vehicle details
 */

import { useTranslation } from 'react-i18next';
import Input from '../common/Input';
import Select from '../common/Select';
import mockDataService from '../../services/mockData';

const VehicleForm = ({ vehicle, onChange, errors = {} }) => {
  const { t, i18n } = useTranslation();
  const carMakes = mockDataService.getCarMakes();
  const carColors = mockDataService.getCarColors(i18n.language);

  const makeOptions = carMakes.map(make => ({
    value: make,
    label: make,
  }));

  const colorOptions = carColors.map(color => ({
    value: color.name,
    label: color.name,
  }));

  // Generate year options (current year to 1950)
  const currentYear = new Date().getFullYear();
  const yearOptions = [];
  for (let year = currentYear; year >= 1950; year--) {
    yearOptions.push({ value: year.toString(), label: year.toString() });
  }

  const handleInputChange = (field, value) => {
    onChange({ [field]: value });
  };

  return (
    <div className="vehicle-form">
      <h2 className="section-title">{t('booking.vehicle.title')}</h2>
      
      <div className="form-grid">
        <Select
          label={t('booking.vehicle.make')}
          options={makeOptions}
          placeholder={t('booking.vehicle.make')}
          value={vehicle.make}
          onChange={(e) => handleInputChange('make', e.target.value)}
          error={errors.make}
          required
        />

        <Input
          label={t('booking.vehicle.model')}
          value={vehicle.model}
          onChange={(e) => handleInputChange('model', e.target.value)}
          error={errors.model}
          required
        />

        <Select
          label={t('booking.vehicle.year')}
          options={yearOptions}
          placeholder={t('booking.vehicle.year')}
          value={vehicle.year}
          onChange={(e) => handleInputChange('year', e.target.value)}
          error={errors.year}
          required
        />

        <Select
          label={t('booking.vehicle.color')}
          options={colorOptions}
          placeholder={t('booking.vehicle.color')}
          value={vehicle.color}
          onChange={(e) => handleInputChange('color', e.target.value)}
          error={errors.color}
          required
        />

        <Input
          label={t('booking.vehicle.licensePlate')}
          value={vehicle.licensePlate}
          onChange={(e) => handleInputChange('licensePlate', e.target.value)}
          error={errors.licensePlate}
          containerClassName="col-span-2"
          required
        />

        <Input
          label={t('booking.vehicle.notes')}
          value={vehicle.notes}
          onChange={(e) => handleInputChange('notes', e.target.value)}
          error={errors.notes}
          containerClassName="col-span-2"
        />
      </div>
    </div>
  );
};

export default VehicleForm;
