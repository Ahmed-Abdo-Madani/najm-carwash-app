/**
 * AddressForm - Component for entering address details
 */

import { useTranslation } from 'react-i18next';
import Input from '../common/Input';
import Select from '../common/Select';
import mockDataService from '../../services/mockData';

const AddressForm = ({ address, onChange, errors = {} }) => {
  const { t, i18n } = useTranslation();
  const cities = mockDataService.getCities(i18n.language);

  const cityOptions = cities.map(city => ({
    value: city.id,
    label: city.name,
  }));

  const handleInputChange = (field, value) => {
    onChange({ [field]: value });
  };

  return (
    <div className="address-form">
      <h2 className="section-title">{t('booking.address.title')}</h2>
      
      <div className="form-grid">
        <Select
          label={t('booking.address.city')}
          options={cityOptions}
          placeholder={t('booking.address.selectCity')}
          value={address.city}
          onChange={(e) => handleInputChange('city', e.target.value)}
          error={errors.city}
          required
        />

        <Input
          label={t('booking.address.district')}
          value={address.district}
          onChange={(e) => handleInputChange('district', e.target.value)}
          error={errors.district}
          required
        />

        <Input
          label={t('booking.address.street')}
          value={address.street}
          onChange={(e) => handleInputChange('street', e.target.value)}
          error={errors.street}
          required
        />

        <Input
          label={t('booking.address.buildingNumber')}
          value={address.buildingNumber}
          onChange={(e) => handleInputChange('buildingNumber', e.target.value)}
          error={errors.buildingNumber}
        />

        <Input
          label={t('booking.address.additionalInfo')}
          value={address.additionalInfo}
          onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
          error={errors.additionalInfo}
          containerClassName="col-span-2"
        />
      </div>
    </div>
  );
};

export default AddressForm;
