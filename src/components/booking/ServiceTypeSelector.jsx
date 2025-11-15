/**
 * ServiceTypeSelector - Component for selecting car wash service type
 */

import { useTranslation } from 'react-i18next';
import Card from '../common/Card';
import mockDataService from '../../services/mockData';
import { formatPrice } from '../../utils/formatters';

const ServiceTypeSelector = ({ selected, onSelect }) => {
  const { t, i18n } = useTranslation();
  const services = mockDataService.getServiceTypes(i18n.language);

  return (
    <div className="service-type-selector">
      <h2 className="section-title">{t('booking.selectService')}</h2>
      
      <div className="services-grid">
        {services.map((service) => {
          const isSelected = selected === service.id;
          
          return (
            <Card
              key={service.id}
              className={`service-type-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(service.id)}
              hoverable
            >
              <div className="service-type-header">
                <h3 className="service-type-name">{service.name}</h3>
                <div className="service-type-price">
                  {formatPrice(service.price, i18n.language)}
                </div>
              </div>
              <p className="service-type-description">{service.description}</p>
              <div className="service-type-duration">
                ⏱️ {service.duration} {t('common.minutes', 'دقيقة')}
              </div>
              {isSelected && (
                <div className="service-type-check">✓</div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceTypeSelector;
