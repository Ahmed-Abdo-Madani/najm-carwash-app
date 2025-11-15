/**
 * NotFound - 404 error page
 */

import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { ROUTES } from '../utils/constants';

const NotFound = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate(ROUTES.HOME);
  };

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">404</div>
        <h1 className="not-found-title">{t('errors.notFound')}</h1>
        <p className="not-found-text">
          {t('errors.notFoundMessage', 'الصفحة التي تبحث عنها غير موجودة')}
        </p>
        
        <div className="not-found-actions">
          <Button variant="primary" onClick={handleGoHome}>
            {t('buttons.goHome', 'العودة للرئيسية')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
